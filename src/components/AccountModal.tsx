import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Mail, 
  UserPlus, 
  Plus, 
  Users, 
  Edit3, 
  Check, 
  LogOut, 
  Sparkles, 
  Wallet2, 
  Trash2,
  Lock,
  Upload,
  Camera,
  MapPin
} from 'lucide-react';
import { UserProfile } from '../types';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onUserChange: (user: UserProfile) => void;
  showToast: (msg: string) => void;
}

const AVATAR_PRESETS = [
  { id: 'av1', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80', label: 'Ana' },
  { id: 'av2', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80', label: 'Carlos' },
  { id: 'av3', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80', label: 'Julia' },
  { id: 'av4', url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80', label: 'Mateus' },
  { id: 'av5', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80', label: 'Fernanda' },
  { id: 'av6', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80', label: 'Lucas' },
];

const LOCAL_STORAGE_KEY_ACCOUNTS = 'shopee_br_registered_accounts_v1';

export function AccountModal({ isOpen, onClose, currentUser, onUserChange, showToast }: AccountModalProps) {
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'register' | 'switch'>('profile');
  const [registeredAccounts, setRegisteredAccounts] = useState<UserProfile[]>([]);

  // Form states for custom Registration
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_PRESETS[0].url);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [useCustomAvatar, setUseCustomAvatar] = useState(false);
  const [regPixKey, setRegPixKey] = useState('');
  const [regPixType, setRegPixType] = useState<'CPF' | 'Email' | 'Telefone' | 'Aleatoria'>('CPF');
  const [regRua, setRegRua] = useState('');
  const [regNumero, setRegNumero] = useState('');
  const [regBairro, setRegBairro] = useState('');
  const [regCidade, setRegCidade] = useState('');
  const [regEstado, setRegEstado] = useState('SP');
  const [regCep, setRegCep] = useState('');
  const [regComplemento, setRegComplemento] = useState('');

  // Form states for Profile edit
  const [editName, setEditName] = useState(currentUser.nome);
  const [editEmail, setEditEmail] = useState(currentUser.email);
  const [editPixKey, setEditPixKey] = useState(currentUser.chavePix || '');
  const [editPixType, setEditPixType] = useState<'CPF' | 'Email' | 'Telefone' | 'Aleatoria'>(currentUser.tipoChavePix || 'CPF');
  const [editAvatar, setEditAvatar] = useState(currentUser.avatar);
  const [isEditing, setIsEditing] = useState(false);

  // Form states for Address edit
  const [editRua, setEditRua] = useState(currentUser.endereco?.rua || '');
  const [editNumero, setEditNumero] = useState(currentUser.endereco?.numero || '');
  const [editBairro, setEditBairro] = useState(currentUser.endereco?.bairro || '');
  const [editCidade, setEditCidade] = useState(currentUser.endereco?.cidade || '');
  const [editEstado, setEditEstado] = useState(currentUser.endereco?.estado || 'SP');
  const [editCep, setEditCep] = useState(currentUser.endereco?.cep || '');
  const [editComplemento, setEditComplemento] = useState(currentUser.endereco?.complemento || '');

  // Helper to read image files and return Base64 string
  const handleImageUpload = (file: File, callback: (base64: string) => void) => {
    const maxFileSize = 2 * 1024 * 1024; // 2MB limit
    if (file.size > maxFileSize) {
      showToast('A imagem deve ter no máximo 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        callback(reader.result);
      }
    };
    reader.onerror = () => {
      showToast('Erro ao ler o arquivo de imagem.');
    };
    reader.readAsDataURL(file);
  };

  // Load all accounts on opening
  useEffect(() => {
    if (isOpen) {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY_ACCOUNTS);
      let list: UserProfile[] = [];
      if (stored) {
        try {
          list = JSON.parse(stored);
        } catch (e) {
          list = [currentUser];
        }
      } else {
        list = [currentUser];
        localStorage.setItem(LOCAL_STORAGE_KEY_ACCOUNTS, JSON.stringify(list));
      }

      // Ensure active user is always in the list
      if (!list.some(acc => acc.uid === currentUser.uid)) {
        list.push(currentUser);
        localStorage.setItem(LOCAL_STORAGE_KEY_ACCOUNTS, JSON.stringify(list));
      }

      setRegisteredAccounts(list);
      
      // Reset form edit fields
      setEditName(currentUser.nome);
      setEditEmail(currentUser.email);
      setEditPixKey(currentUser.chavePix || '');
      setEditPixType(currentUser.tipoChavePix || 'CPF');
      setEditAvatar(currentUser.avatar);
      setEditRua(currentUser.endereco?.rua || '');
      setEditNumero(currentUser.endereco?.numero || '');
      setEditBairro(currentUser.endereco?.bairro || '');
      setEditCidade(currentUser.endereco?.cidade || '');
      setEditEstado(currentUser.endereco?.estado || 'SP');
      setEditCep(currentUser.endereco?.cep || '');
      setEditComplemento(currentUser.endereco?.complemento || '');
      setIsEditing(false);
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  // Handle registration submission
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) {
      showToast('Por favor, preencha o nome e e-mail!');
      return;
    }

    const finalAvatar = useCustomAvatar ? (customAvatarUrl.trim() || AVATAR_PRESETS[0].url) : selectedAvatar;

    const newAccount: UserProfile = {
      uid: `usr-${Date.now()}`,
      nome: regName.trim(),
      email: regEmail.trim(),
      avatar: finalAvatar,
      chavePix: regPixKey.trim() || undefined,
      tipoChavePix: regPixKey.trim() ? regPixType : undefined,
      endereco: regCep.trim() ? {
        rua: regRua.trim(),
        numero: regNumero.trim(),
        bairro: regBairro.trim(),
        cidade: regCidade.trim(),
        estado: regEstado,
        cep: regCep.trim(),
        complemento: regComplemento.trim() || undefined,
      } : undefined,
    };

    // Save list of accounts
    const updatedAccounts = [...registeredAccounts, newAccount];
    setRegisteredAccounts(updatedAccounts);
    localStorage.setItem(LOCAL_STORAGE_KEY_ACCOUNTS, JSON.stringify(updatedAccounts));

    // Automatically switch active user
    onUserChange(newAccount);
    showToast(`Conta criada com sucesso! Bem-vindo(a), ${newAccount.nome}!`);

    // Reset fields
    setRegName('');
    setRegEmail('');
    setRegPixKey('');
    setRegRua('');
    setRegNumero('');
    setRegBairro('');
    setRegCidade('');
    setRegEstado('SP');
    setRegCep('');
    setRegComplemento('');
    setUseCustomAvatar(false);
    setCustomAvatarUrl('');
    setActiveSubTab('profile');
  };

  // Switch to selected account
  const handleSwitchAccount = (acc: UserProfile) => {
    onUserChange(acc);
    showToast(`Alternado para conta: ${acc.nome}`);
    setActiveSubTab('profile');
  };

  // Delete an account (as long as it's not the currently active one)
  const handleDeleteAccount = (uidToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering switch account
    if (uidToDelete === currentUser.uid) {
      showToast('Você não pode remover a conta ativa no momento!');
      return;
    }

    const updated = registeredAccounts.filter(acc => acc.uid !== uidToDelete);
    setRegisteredAccounts(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY_ACCOUNTS, JSON.stringify(updated));
    showToast('Conta excluída com sucesso.');
  };

  // Save edits of the current account
  const handleSaveProfileEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editEmail.trim()) {
      showToast('Nome e email não podem ser vazios.');
      return;
    }

    const updatedUser: UserProfile = {
      ...currentUser,
      nome: editName.trim(),
      email: editEmail.trim(),
      avatar: editAvatar,
      chavePix: editPixKey.trim() || undefined,
      tipoChavePix: editPixKey.trim() ? editPixType : undefined,
      endereco: editCep.trim() ? {
        rua: editRua.trim(),
        numero: editNumero.trim(),
        bairro: editBairro.trim(),
        cidade: editCidade.trim(),
        estado: editEstado,
        cep: editCep.trim(),
        complemento: editComplemento.trim() || undefined,
      } : undefined,
    };

    // Update active user state
    onUserChange(updatedUser);

    // Update in registered accounts list
    const updatedList = registeredAccounts.map(acc => {
      if (acc.uid === currentUser.uid) {
        return updatedUser;
      }
      return acc;
    });

    setRegisteredAccounts(updatedList);
    localStorage.setItem(LOCAL_STORAGE_KEY_ACCOUNTS, JSON.stringify(updatedList));

    setIsEditing(false);
    showToast('Perfil atualizado com sucesso!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" id="account-modal-overlay">
      <div 
        className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh] md:max-h-[85vh] animate-scale-up"
        id="account-modal-container"
      >
        {/* Header decoration */}
        <div className="bg-[#EE4D2D] p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/15 hover:bg-black/30 text-white rounded-full transition cursor-pointer"
            id="close-account-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2.5 rounded-2xl">
              <UserPlus className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold tracking-tight">Portal de Contas Shopee BR</h3>
              <p className="text-xs text-orange-100 mt-0.5">Gerencie seu perfil, cadastre novas contas e mude de usuário.</p>
            </div>
          </div>
        </div>

        {/* Modal Sub-Tabs */}
        <div className="flex border-b border-gray-100 bg-gray-50/75 p-1" id="account-modal-tabs">
          <button
            onClick={() => setActiveSubTab('profile')}
            className={`flex-1 py-3 text-xs font-bold transition rounded-xl flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'profile'
                ? 'bg-white text-[#EE4D2D] shadow-sm'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Minha Conta
          </button>
          <button
            onClick={() => {
              setActiveSubTab('register');
              // Pre-select preset avatar
              if (!regName) {
                setSelectedAvatar(AVATAR_PRESETS[0].url);
              }
            }}
            className={`flex-1 py-3 text-xs font-bold transition rounded-xl flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'register'
                ? 'bg-white text-[#EE4D2D] shadow-sm'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            Criar Nova Conta
          </button>
          <button
            onClick={() => setActiveSubTab('switch')}
            className={`flex-1 py-3 text-xs font-bold transition rounded-xl flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'switch'
                ? 'bg-white text-[#EE4D2D] shadow-sm'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Alternar Usuários ({registeredAccounts.length})
          </button>
        </div>

        {/* Content Body - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-sm text-gray-700">
          
          {/* TAB 1: MINHA CONTA (PROFILE & MANAGE) */}
          {activeSubTab === 'profile' && (
            <div className="space-y-6" id="account-tab-profile">
              {!isEditing ? (
                <div className="space-y-6">
                  {/* Current Account Details Card */}
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50/50 p-5 rounded-2xl border border-orange-100 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <img 
                      src={currentUser.avatar} 
                      alt={currentUser.nome} 
                      className="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-md bg-gray-100"
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-center sm:justify-start gap-1.5">
                        <h4 className="font-extrabold text-gray-800 text-lg leading-tight">{currentUser.nome}</h4>
                        <span className="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded-md font-bold flex items-center gap-0.5">
                          <Sparkles className="w-2.5 h-2.5" /> Ouro
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 flex items-center justify-center sm:justify-start gap-1">
                        <Mail className="w-3 h-3 text-gray-400" />
                        {currentUser.email}
                      </p>
                      <p className="text-[10px] text-gray-400 font-mono">UID: {currentUser.uid}</p>
                    </div>

                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-3.5 py-2 bg-white hover:bg-gray-50 border border-gray-200 text-xs text-gray-700 font-bold rounded-xl shadow-sm transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Editar
                    </button>
                  </div>

                  {/* PIX / Finance Details */}
                  <div className="border border-gray-100 rounded-2xl p-4 space-y-3 bg-gray-50/50">
                    <div className="flex items-center gap-2 text-gray-800 font-bold text-xs uppercase tracking-wide">
                      <Wallet2 className="w-4 h-4 text-[#EE4D2D]" />
                      Dados Financeiros / Chave PIX
                    </div>
                    {currentUser.chavePix ? (
                      <div className="p-3 bg-white border border-gray-100 rounded-xl space-y-1">
                        <p className="text-[11px] text-gray-400 font-bold">Chave de Saque ({currentUser.tipoChavePix})</p>
                        <p className="text-sm font-semibold text-gray-800 font-mono">{currentUser.chavePix}</p>
                        <p className="text-[11px] text-green-600 font-medium flex items-center gap-0.5 pt-1">
                          <Check className="w-3.5 h-3.5" /> Vinculado com o Programa de Afiliados
                        </p>
                      </div>
                    ) : (
                      <div className="p-4 text-center bg-white border border-dashed border-gray-200 rounded-xl space-y-2">
                        <p className="text-xs text-gray-500">Nenhuma Chave PIX vinculada a esta conta.</p>
                        <button
                          onClick={() => setIsEditing(true)}
                          className="text-xs font-bold text-[#EE4D2D] hover:underline"
                        >
                          Adicionar Chave de Saque
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Endereço de Entrega Details */}
                  <div className="border border-gray-100 rounded-2xl p-4 space-y-3 bg-gray-50/50">
                    <div className="flex items-center gap-2 text-gray-800 font-bold text-xs uppercase tracking-wide">
                      <MapPin className="w-4 h-4 text-[#EE4D2D]" />
                      Endereço de Entrega
                    </div>
                    {currentUser.endereco ? (
                      <div className="p-3 bg-white border border-gray-100 rounded-xl space-y-1 text-xs">
                        <p className="font-semibold text-gray-800">
                          {currentUser.endereco.rua}, {currentUser.endereco.numero}
                          {currentUser.endereco.complemento && ` - ${currentUser.endereco.complemento}`}
                        </p>
                        <p className="text-gray-500">
                          {currentUser.endereco.bairro} • {currentUser.endereco.cidade} - {currentUser.endereco.estado}
                        </p>
                        <p className="text-[11px] font-mono text-gray-400">CEP: {currentUser.endereco.cep}</p>
                      </div>
                    ) : (
                      <div className="p-4 text-center bg-white border border-dashed border-gray-200 rounded-xl space-y-2">
                        <p className="text-xs text-gray-500">Nenhum endereço de entrega cadastrado.</p>
                        <button
                          onClick={() => setIsEditing(true)}
                          className="text-xs font-bold text-[#EE4D2D] hover:underline"
                        >
                          Cadastrar Endereço de Entrega
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Security Badge */}
                  <div className="flex items-start gap-2.5 p-3 bg-orange-50/40 border border-orange-100/50 rounded-xl text-xs text-orange-900">
                    <Lock className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <p className="leading-normal">
                      Esta é uma conta persistida localmente no seu navegador. Os seus dados de compras, saldo do afiliado e produtos cadastrados estarão salvos de forma segura em cache.
                    </p>
                  </div>
                </div>
              ) : (
                /* EDIT PROFILE MODE */
                <form onSubmit={handleSaveProfileEdit} className="space-y-4">
                  <h4 className="font-extrabold text-gray-800 text-sm">Editar Informações de Perfil</h4>
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">Nome Completo</label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-200 focus:border-[#EE4D2D] outline-none transition"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">E-mail</label>
                    <input
                      type="email"
                      required
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-200 focus:border-[#EE4D2D] outline-none transition"
                      placeholder="nome@provedor.com"
                    />
                  </div>

                  {/* PIX Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-1 space-y-1.5">
                      <label className="text-xs font-bold text-gray-600 block">Tipo PIX</label>
                      <select
                        value={editPixType}
                        onChange={(e) => setEditPixType(e.target.value as any)}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-200 focus:border-[#EE4D2D] outline-none transition bg-white"
                      >
                        <option value="CPF">CPF</option>
                        <option value="Email">E-mail</option>
                        <option value="Telefone">Celular</option>
                        <option value="Aleatoria">Chave Aleatória</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-xs font-bold text-gray-600 block">Chave PIX (Para Receber Comissões)</label>
                      <input
                        type="text"
                        value={editPixKey}
                        onChange={(e) => setEditPixKey(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-200 focus:border-[#EE4D2D] outline-none transition"
                        placeholder="Ex: seu CPF, e-mail ou telefone"
                      />
                    </div>
                  </div>

                  {/* Edit Avatar Selector */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-600 block">Selecionar Foto de Perfil</label>
                    <div className="grid grid-cols-6 gap-2">
                      {AVATAR_PRESETS.map((av) => (
                        <button
                          key={av.id}
                          type="button"
                          onClick={() => setEditAvatar(av.url)}
                          className={`relative rounded-full aspect-square border-2 overflow-hidden hover:scale-105 transition cursor-pointer bg-gray-100 ${
                            editAvatar === av.url ? 'border-[#EE4D2D] ring-2 ring-orange-100' : 'border-transparent'
                          }`}
                        >
                          <img src={av.url} alt={av.label} className="w-full h-full object-cover" />
                          {editAvatar === av.url && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <Check className="w-4 h-4 text-white font-bold" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                    
                    {/* Local File Upload Option */}
                    <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-3 flex flex-col items-center justify-center gap-1">
                      <p className="text-xs font-bold text-gray-700">Ou escolha uma imagem do seu dispositivo</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleImageUpload(file, (base64) => {
                              setEditAvatar(base64);
                              showToast('Foto da galeria carregada com sucesso!');
                            });
                          }
                        }}
                        className="text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-[#EE4D2D] hover:file:bg-orange-100 cursor-pointer block w-full max-w-xs"
                      />
                    </div>
                    
                    <div className="space-y-1.5 pt-1">
                      <label className="text-[11px] font-bold text-gray-500 block">Ou insira a URL de uma imagem personalizada:</label>
                      <input
                        type="url"
                        value={editAvatar}
                        onChange={(e) => setEditAvatar(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                        placeholder="https://exemplo.com/sua-foto.jpg"
                      />
                     </div>
                  </div>

                  {/* Edit Address Section */}
                  <div className="border-t border-gray-100 pt-4 space-y-3">
                    <h5 className="font-extrabold text-gray-800 text-xs flex items-center gap-1.5 uppercase tracking-wide">
                      <MapPin className="w-4 h-4 text-[#EE4D2D]" />
                      Endereço de Entrega (Opcional)
                    </h5>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 block">CEP</label>
                        <input
                          type="text"
                          value={editCep}
                          onChange={(e) => setEditCep(e.target.value)}
                          placeholder="00000-000"
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                        />
                      </div>

                      <div className="col-span-2 space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 block">Rua / Logradouro</label>
                        <input
                          type="text"
                          value={editRua}
                          onChange={(e) => setEditRua(e.target.value)}
                          placeholder="Ex: Avenida Paulista"
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 block">Número</label>
                        <input
                          type="text"
                          value={editNumero}
                          onChange={(e) => setEditNumero(e.target.value)}
                          placeholder="Ex: 1000"
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                        />
                      </div>

                      <div className="col-span-2 space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 block">Complemento</label>
                        <input
                          type="text"
                          value={editComplemento}
                          onChange={(e) => setEditComplemento(e.target.value)}
                          placeholder="Ex: Apto 12, Bloco B (Opcional)"
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 block">Bairro</label>
                        <input
                          type="text"
                          value={editBairro}
                          onChange={(e) => setEditBairro(e.target.value)}
                          placeholder="Ex: Centro"
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 block">Cidade</label>
                        <input
                          type="text"
                          value={editCidade}
                          onChange={(e) => setEditCidade(e.target.value)}
                          placeholder="Ex: São Paulo"
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-600 block">Estado</label>
                        <select
                          value={editEstado}
                          onChange={(e) => setEditEstado(e.target.value)}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition bg-white"
                        >
                          <option value="AC">AC</option>
                          <option value="AL">AL</option>
                          <option value="AP">AP</option>
                          <option value="AM">AM</option>
                          <option value="BA">BA</option>
                          <option value="CE">CE</option>
                          <option value="DF">DF</option>
                          <option value="ES">ES</option>
                          <option value="GO">GO</option>
                          <option value="MA">MA</option>
                          <option value="MT">MT</option>
                          <option value="MS">MS</option>
                          <option value="MG">MG</option>
                          <option value="PA">PA</option>
                          <option value="PB">PB</option>
                          <option value="PR">PR</option>
                          <option value="PE">PE</option>
                          <option value="PI">PI</option>
                          <option value="RJ">RJ</option>
                          <option value="RN">RN</option>
                          <option value="RS">RS</option>
                          <option value="RO">RO</option>
                          <option value="RR">RR</option>
                          <option value="SC">SC</option>
                          <option value="SP">SP</option>
                          <option value="SE">SE</option>
                          <option value="TO">TO</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2.5 pt-4 border-t border-gray-100">
                    <button
                      type="submit"
                      className="flex-1 bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-sm hover:shadow transition text-center text-xs cursor-pointer"
                    >
                      Salvar Alterações
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2.5 px-4 rounded-xl transition text-center text-xs cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: CRIAR CONTA (REGISTER NEW ACCOUNT) */}
          {activeSubTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4" id="account-tab-register">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2 mb-1">
                <UserPlus className="w-4 h-4 text-[#EE4D2D]" />
                <h4 className="font-extrabold text-gray-900 text-sm">Criar um Perfil Personalizado</h4>
              </div>

              {/* Name input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-600 block">Nome Completo do Usuário <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-200 focus:border-[#EE4D2D] outline-none transition"
                  placeholder="Ex: Maria Souza Silva, João da Silva"
                />
              </div>

              {/* Email input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-600 block">E-mail de Contato <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-200 focus:border-[#EE4D2D] outline-none transition"
                  placeholder="exemplo@shopeemarketplace.com"
                />
              </div>

              {/* PIX inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1 space-y-1.5">
                  <label className="text-xs font-bold text-gray-600 block">Tipo PIX</label>
                  <select
                    value={regPixType}
                    onChange={(e) => setRegPixType(e.target.value as any)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-200 focus:border-[#EE4D2D] outline-none transition bg-white"
                  >
                    <option value="CPF">CPF</option>
                    <option value="Email">E-mail</option>
                    <option value="Telefone">Celular</option>
                    <option value="Aleatoria">Chave Aleatória</option>
                  </select>
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-gray-600 block">Chave PIX (Opcional)</label>
                  <input
                    type="text"
                    value={regPixKey}
                    onChange={(e) => setRegPixKey(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-orange-200 focus:border-[#EE4D2D] outline-none transition"
                    placeholder="Adicione agora ou mais tarde"
                  />
                </div>
              </div>

              {/* Avatar Preset Selection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-600">Escolha uma Foto de Perfil</label>
                  <div className="flex items-center gap-1.5">
                    <input 
                      type="checkbox" 
                      id="custom_avatar_toggle"
                      checked={useCustomAvatar}
                      onChange={(e) => setUseCustomAvatar(e.target.checked)}
                      className="rounded border-gray-300 text-[#EE4D2D] focus:ring-orange-200" 
                    />
                    <label htmlFor="custom_avatar_toggle" className="text-[11px] font-bold text-gray-500 cursor-pointer select-none">Inserir URL personalizada</label>
                  </div>
                </div>

                {!useCustomAvatar ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-6 gap-2">
                      {AVATAR_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setSelectedAvatar(preset.url)}
                          className={`relative rounded-full aspect-square overflow-hidden hover:scale-105 transition border-2 cursor-pointer bg-gray-100 ${
                            selectedAvatar === preset.url ? 'border-[#EE4D2D] ring-2 ring-orange-100' : 'border-transparent'
                          }`}
                          title={preset.label}
                        >
                          <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                          {selectedAvatar === preset.url && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <Check className="w-4.5 h-4.5 text-white font-bold" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>

                    {/* Local File Upload Option for Registration */}
                    <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-3 flex flex-col items-center justify-center gap-1">
                      <p className="text-xs font-bold text-gray-700">Ou escolha uma imagem do seu dispositivo</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleImageUpload(file, (base64) => {
                              setSelectedAvatar(base64);
                              showToast('Foto da galeria carregada para a nova conta!');
                            });
                          }
                        }}
                        className="text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-[#EE4D2D] hover:file:bg-orange-100 cursor-pointer block w-full max-w-xs"
                      />
                      {selectedAvatar.startsWith('data:image/') && (
                        <p className="text-[11px] text-green-600 font-bold flex items-center gap-1 mt-1">
                          <Check className="w-3.5 h-3.5" /> Foto Personalizada Carregada!
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <input
                      type="url"
                      value={customAvatarUrl}
                      onChange={(e) => setCustomAvatarUrl(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                      placeholder="https://exemplo.com/seu-avatar.png"
                    />
                    <span className="text-[10px] text-gray-400">Insira uma URL de imagem pública direta.</span>
                  </div>
                )}
              </div>

              {/* Register Address Section */}
              <div className="border-t border-gray-100 pt-4 space-y-3">
                <h5 className="font-extrabold text-gray-800 text-xs flex items-center gap-1.5 uppercase tracking-wide">
                  <MapPin className="w-4 h-4 text-[#EE4D2D]" />
                  Endereço de Entrega (Opcional)
                </h5>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">CEP</label>
                    <input
                      type="text"
                      value={regCep}
                      onChange={(e) => setRegCep(e.target.value)}
                      placeholder="00000-000"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                    />
                  </div>

                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">Rua / Logradouro</label>
                    <input
                      type="text"
                      value={regRua}
                      onChange={(e) => setRegRua(e.target.value)}
                      placeholder="Ex: Avenida Paulista"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">Número</label>
                    <input
                      type="text"
                      value={regNumero}
                      onChange={(e) => setRegNumero(e.target.value)}
                      placeholder="Ex: 1000"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                    />
                  </div>

                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">Complemento</label>
                    <input
                      type="text"
                      value={regComplemento}
                      onChange={(e) => setRegComplemento(e.target.value)}
                      placeholder="Ex: Apto 12 (Opcional)"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">Bairro</label>
                    <input
                      type="text"
                      value={regBairro}
                      onChange={(e) => setRegBairro(e.target.value)}
                      placeholder="Ex: Centro"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">Cidade</label>
                    <input
                      type="text"
                      value={regCidade}
                      onChange={(e) => setRegCidade(e.target.value)}
                      placeholder="Ex: São Paulo"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-600 block">Estado</label>
                    <select
                      value={regEstado}
                      onChange={(e) => setRegEstado(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-orange-200 outline-none transition bg-white"
                    >
                      <option value="AC">AC</option>
                      <option value="AL">AL</option>
                      <option value="AP">AP</option>
                      <option value="AM">AM</option>
                      <option value="BA">BA</option>
                      <option value="CE">CE</option>
                      <option value="DF">DF</option>
                      <option value="ES">ES</option>
                      <option value="GO">GO</option>
                      <option value="MA">MA</option>
                      <option value="MT">MT</option>
                      <option value="MS">MS</option>
                      <option value="MG">MG</option>
                      <option value="PA">PA</option>
                      <option value="PB">PB</option>
                      <option value="PR">PR</option>
                      <option value="PE">PE</option>
                      <option value="PI">PI</option>
                      <option value="RJ">RJ</option>
                      <option value="RN">RN</option>
                      <option value="RS">RS</option>
                      <option value="RO">RO</option>
                      <option value="RR">RR</option>
                      <option value="SC">SC</option>
                      <option value="SP">SP</option>
                      <option value="SE">SE</option>
                      <option value="TO">TO</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <button
                  type="submit"
                  className="w-full bg-[#EE4D2D] hover:bg-orange-600 text-white font-extrabold py-3 px-4 rounded-xl shadow-md transition text-center text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  Concluir Cadastro & Entrar
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: ALTERNAR CONTAS (SWITCH ACCOUNTS) */}
          {activeSubTab === 'switch' && (
            <div className="space-y-3" id="account-tab-switch">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-1">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#EE4D2D]" />
                  <h4 className="font-extrabold text-gray-900 text-sm">Selecione uma conta cadastrada</h4>
                </div>
                <span className="text-[11px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                  {registeredAccounts.length} Cadastradas
                </span>
              </div>

              <div className="space-y-2 max-h-[40vh] overflow-y-auto pr-1">
                {registeredAccounts.map((acc) => {
                  const isActive = acc.uid === currentUser.uid;
                  return (
                    <div
                      key={acc.uid}
                      onClick={() => handleSwitchAccount(acc)}
                      className={`group p-3.5 rounded-2xl border transition flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'bg-orange-50/50 border-orange-300/60 ring-1 ring-orange-400/20'
                          : 'bg-white border-gray-200/80 hover:bg-gray-50 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={acc.avatar} 
                          alt={acc.nome} 
                          className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-sm bg-gray-100"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-gray-800 text-xs sm:text-sm group-hover:text-[#EE4D2D] transition">{acc.nome}</span>
                            {isActive && (
                              <span className="bg-[#EE4D2D] text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">Ativa</span>
                            )}
                          </div>
                          <span className="text-xs text-gray-500 font-normal">{acc.email}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {/* Show check on active */}
                        {isActive ? (
                          <span className="p-1.5 bg-orange-100 text-[#EE4D2D] rounded-full">
                            <Check className="w-3.5 h-3.5 font-bold" />
                          </span>
                        ) : (
                          <>
                            {/* Delete Button (disabled for demo / active accounts) */}
                            {registeredAccounts.length > 1 && (
                              <button
                                onClick={(e) => handleDeleteAccount(acc.uid, e)}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                                title="Excluir Conta"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                            <span className="text-[10px] text-gray-400 font-bold group-hover:text-[#EE4D2D] px-2 py-1 bg-gray-50 group-hover:bg-orange-50 rounded-lg transition">
                              Selecionar
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Instruction Card */}
              <div className="p-3 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-between text-xs text-gray-500">
                <span>Quer adicionar outro perfil?</span>
                <button
                  onClick={() => setActiveSubTab('register')}
                  className="font-bold text-[#EE4D2D] hover:underline"
                >
                  Cadastrar Novo +
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[11px] text-gray-400 font-medium">
            <span>Marketplace BR • Conta Local</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-200 text-xs font-bold text-gray-700 rounded-xl transition cursor-pointer"
          >
            Fechar Janela
          </button>
        </div>
      </div>
    </div>
  );
}
