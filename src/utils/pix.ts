/**
 * Utility to generate realistic PIX EMV Code (BR Code)
 */

function crc16(str: string): string {
  let crc = 0xFFFF;
  const strlen = str.length;

  for (let c = 0; c < strlen; c++) {
    crc ^= str.charCodeAt(c) << 8;
    for (let i = 0; i < 8; i++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xFFFF;
      } else {
        crc = (crc << 1) & 0xFFFF;
      }
    }
  }

  let hex = crc.toString(16).toUpperCase();
  if (hex.length < 4) {
    hex = ('0000' + hex).slice(-4);
  }
  return hex;
}

export function generatePixCode(
  chavePix: string,
  nomeRecebedor: string,
  cidade: string,
  valor: number,
  txid: string = 'MARKETPLACEBR'
): string {
  const formatField = (id: string, value: string): string => {
    const len = value.length.toString().padStart(2, '0');
    return `${id}${len}${value}`;
  };

  const cleanChave = chavePix.trim();
  const cleanNome = nomeRecebedor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").slice(0, 25).toUpperCase() || 'MARKETPLACE BR';
  const cleanCidade = cidade.normalize("NFD").replace(/[\u0300-\u036f]/g, "").slice(0, 15).toUpperCase() || 'SAO PAULO';
  const valStr = valor.toFixed(2);
  const cleanTxid = txid.replace(/[^a-zA-Z0-9]/g, '').slice(0, 25) || 'TX123456';

  // 26: Merchant Account Info
  const gui = formatField('00', 'br.gov.bcb.pix');
  const key = formatField('01', cleanChave);
  const merchantAccountInfo = formatField('26', `${gui}${key}`);

  // 52: Merchant Category Code
  const mcc = formatField('52', '0000');
  // 53: Transaction Currency (986 = BRL)
  const currency = formatField('53', '986');
  // 54: Transaction Amount
  const amount = formatField('54', valStr);
  // 58: Country Code
  const country = formatField('58', 'BR');
  // 59: Merchant Name
  const merchantName = formatField('59', cleanNome);
  // 60: Merchant City
  const merchantCity = formatField('60', cleanCidade);

  // 62: Additional Data Field Template (TXID)
  const txidFormatted = formatField('05', cleanTxid);
  const additionalData = formatField('62', txidFormatted);

  const payloadNoCRC =
    '000201' +
    merchantAccountInfo +
    mcc +
    currency +
    amount +
    country +
    merchantName +
    merchantCity +
    additionalData +
    '6304';

  const crc = crc16(payloadNoCRC);
  return payloadNoCRC + crc;
}

export interface PixFeeConfig {
  fee: number;
  minBalance: number;
  maxBalance: number;
  description: string;
}

export const PIX_FEE_TIERS: PixFeeConfig[] = [
  { minBalance: 0, maxBalance: 100, fee: 1.90, description: "Até R$ 100,00 de saldo" },
  { minBalance: 100.01, maxBalance: 500, fee: 4.90, description: "De R$ 100,01 até R$ 500,00" },
  { minBalance: 500.01, maxBalance: 1500, fee: 9.90, description: "De R$ 500,01 até R$ 1.500,00" },
  { minBalance: 1500.01, maxBalance: 5000, fee: 24.90, description: "De R$ 1.500,01 até R$ 5.000,00" },
  { minBalance: 5000.01, maxBalance: Infinity, fee: 59.90, description: "Acima de R$ 5.000,00" }
];

export function getPixFeeForAvailableBalance(saldo: number): number {
  const tier = PIX_FEE_TIERS.find(t => saldo >= t.minBalance && saldo <= t.maxBalance);
  return tier ? tier.fee : 1.90;
}

