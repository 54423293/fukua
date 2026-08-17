import React, { useState } from 'react';
import {
  Bell,
  BellRing,
  Play,
  Copy,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  Film,
  Send,
  X,
  Flame,
  Radio,
  Plus,
  Moon,
  Settings,
  Trash2,
  Tv,
  CheckCircle2,
  Clock,
  Smartphone,
  Info,
  Sliders,
  Volume2,
  RefreshCw,
  MessageSquare,
  AlertTriangle,
  Lightbulb,
  ExternalLink,
  Cpu,
  BookOpen,
  Share2
} from 'lucide-react';

// Streamer Avatar Component - Clean Esports Light Palette Matching Streamer's Blue/Black Esports Look
function StreamerAvatar({ className = "w-12 h-12", showBadge = false }: { className?: string; showBadge?: boolean }) {
  return (
    <div className={`relative shrink-0 rounded-2xl overflow-hidden shadow-xs border-2 border-white bg-[#EFF6FF] ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bgLightEsports" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EFF6FF" />
            <stop offset="50%" stopColor="#DBEAFE" />
            <stop offset="100%" stopColor="#BFDBFE" />
          </linearGradient>
          <linearGradient id="skin" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF2EB" />
            <stop offset="100%" stopColor="#FAD8C7" />
          </linearGradient>
          <linearGradient id="hpBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="chairLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
        </defs>

        <rect width="200" height="200" fill="url(#bgLightEsports)" />

        {/* Gaming Chair */}
        <path d="M140 70 C165 75 185 100 185 140 L185 200 L115 200 Z" fill="url(#chairLight)" stroke="#94A3B8" strokeWidth="2" />
        <path d="M155 75 C168 80 178 92 180 115 L165 110 C160 92 152 82 145 78 Z" fill="#2563EB" />
        
        {/* Monitor Left */}
        <rect x="-10" y="20" width="45" height="150" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
        <rect x="0" y="30" width="25" height="110" fill="#E2E8F0" stroke="#3B82F6" strokeWidth="1.5" />

        {/* Torso / Dark Tank Top */}
        <path d="M72 135 Q100 148 128 135 L145 200 L55 200 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        
        {/* Neck */}
        <path d="M88 108 L112 108 L114 138 Q100 145 86 138 Z" fill="url(#skin)" />
        <path d="M92 132 Q100 136 108 132" stroke="#E2A688" strokeWidth="1.5" strokeLinecap="round" />

        {/* Arms */}
        <path d="M55 145 Q50 175 40 200 L75 200 Q78 175 75 145 Z" fill="url(#skin)" />
        <path d="M145 145 Q150 175 160 200 L125 200 Q122 175 125 145 Z" fill="url(#skin)" />

        {/* Head Base */}
        <path d="M70 70 Q65 105 100 120 Q135 105 130 70 Q100 50 70 70 Z" fill="url(#skin)" />

        {/* Ears */}
        <path d="M66 85 Q60 88 66 98 Z" fill="url(#skin)" stroke="#D49A80" strokeWidth="1.5" />
        <path d="M134 85 Q140 88 134 98 Z" fill="url(#skin)" stroke="#D49A80" strokeWidth="1.5" />

        {/* Headphones Around Neck */}
        <ellipse cx="70" cy="120" rx="16" ry="18" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
        <ellipse cx="70" cy="120" rx="11" ry="13" fill="url(#hpBlue)" />
        <ellipse cx="130" cy="120" rx="16" ry="18" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
        <ellipse cx="130" cy="120" rx="11" ry="13" fill="url(#hpBlue)" />
        <path d="M68 132 Q100 148 132 132" stroke="#64748B" strokeWidth="6" fill="none" strokeLinecap="round" />

        {/* Eyes */}
        <ellipse cx="86" cy="84" rx="7.5" ry="6" fill="#0F172A" />
        <ellipse cx="114" cy="84" rx="7.5" ry="6" fill="#0F172A" />
        <circle cx="84" cy="82" r="2.5" fill="#FFFFFF" />
        <circle cx="112" cy="82" r="2.5" fill="#FFFFFF" />
        <circle cx="88" cy="86" r="1" fill="#3B82F6" />
        <circle cx="116" cy="86" r="1" fill="#3B82F6" />

        {/* Confident Smile */}
        <path d="M92 102 Q100 108 108 102" stroke="#7C2D12" strokeWidth="2" fill="#FFFFFF" strokeLinecap="round" />
        <path d="M99 90 L101 94" stroke="#D49A80" strokeWidth="1.5" strokeLinecap="round" />

        {/* Black Glasses Frame */}
        <rect x="73" y="74" width="24" height="18" rx="4" fill="none" stroke="#0F172A" strokeWidth="3.2" />
        <rect x="103" y="74" width="24" height="18" rx="4" fill="none" stroke="#0F172A" strokeWidth="3.2" />
        <path d="M97 80 L103 80" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M73 78 L65 74" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M127 78 L135 74" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />

        {/* Spiky Anime Hair */}
        <path d="M62 70 C58 50 75 32 100 30 C125 32 142 50 138 70 C145 65 148 55 144 45 C135 25 110 18 88 22 C68 25 54 40 56 60 C50 66 52 75 62 70 Z" fill="#111317" />
        <path d="M65 65 L72 80 L80 65 L88 82 L96 66 L104 82 L112 66 L122 80 L128 65 L135 72 Q130 45 100 42 Q70 45 65 65 Z" fill="#1E222A" stroke="#0B0D11" strokeWidth="1" />
        <path d="M78 72 L84 84 L90 70 L98 84 L106 70 L115 84 L122 72" fill="#111317" />

        {/* Gaming Keyboard */}
        <rect x="10" y="180" width="180" height="25" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
        <line x1="20" y1="188" x2="180" y2="188" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="6 4" />
        <line x1="20" y1="194" x2="180" y2="194" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="8 3" />

        {/* Hands */}
        <path d="M45 190 Q65 178 80 188 L70 200 L40 200 Z" fill="url(#skin)" stroke="#D49A80" strokeWidth="1" />
        <path d="M155 190 Q135 178 120 188 L130 200 L160 200 Z" fill="url(#skin)" stroke="#D49A80" strokeWidth="1" />
      </svg>

      {showBadge && (
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#0F172A] text-white text-[8px] font-black rounded-full flex items-center justify-center border border-white shadow-xs">
          抖
        </span>
      )}
    </div>
  );
}

interface AccountInfo {
  id: 'main' | 'sub';
  name: string;
  douyinId: string;
  isLive: boolean;
  statusText: string;
  notifyEnabled: boolean;
}

export default function App() {
  // 4 Full Menus: 状态 (Home) | 精彩瞬间 (Replays) | 设置 (Settings) | 帮助 (Help)
  const [activeTab, setActiveTab] = useState<'status' | 'replays' | 'settings' | 'help'>('status');

  // Accounts state (Merged in one card, separate monitoring)
  const [accounts, setAccounts] = useState<AccountInfo[]>([
    {
      id: 'main',
      name: '浮夸（蔡哥不菜）',
      douyinId: 'gameking_ming',
      isLive: true,
      statusText: '正在抖音直播中 · 点击复制抖音号',
      notifyEnabled: true
    },
    {
      id: 'sub',
      name: '老蔡不老',
      douyinId: 'caiming52020',
      isLive: false,
      statusText: '未开播 · 全天候守候中',
      notifyEnabled: true
    }
  ]);

  // Notice Quota: 微信订阅消息剩余次数
  const [noticeQuota, setNoticeQuota] = useState(8);

  // Settings State (Rich customizer)
  const [dndEnabled, setDndEnabled] = useState(false);
  const [dndStartTime, setDndStartTime] = useState('23:00');
  const [dndEndTime, setDndEndTime] = useState('08:00');
  const [studentMode, setStudentModeEnabled] = useState(false);
  const [soundVibrate, setSoundVibrate] = useState(true);
  const [autoCopyOnClick, setAutoCopyOnClick] = useState(true);
  const [doubleCheckPush, setDoubleCheckPush] = useState(true);
  const [fastMode, setFastMode] = useState(true);

  // FAQ Accordions in Help Tab
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  // Toast message
  const [toast, setToast] = useState<string | null>(null);

  // WeChat Native Authorization Dialog Simulation (wx.requestSubscribeMessage)
  const [showWechatAuthModal, setShowWechatAuthModal] = useState(false);

  // Diagnostic result state
  const [diagnosticStatus, setDiagnosticStatus] = useState<string | null>(null);

  // Simulated WeChat Push Notification Banner
  const [wechatNotice, setWechatNotice] = useState<{
    show: boolean;
    title: string;
    body: string;
  }>({
    show: false,
    title: '',
    body: ''
  });

  // Jump guide modal (提示复制抖音号去抖音搜索)
  const [showJumpGuide, setShowJumpGuide] = useState(false);
  const [currentGuideAccount, setCurrentGuideAccount] = useState<AccountInfo | null>(null);

  // Bilibili Search Guide Modal
  const [showBiliGuide, setShowBiliGuide] = useState(false);

  const showToastMsg = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    showToastMsg(`已复制${label}: ${text}`);
  };

  // Copy Bilibili Name and open 3-step guide
  const handleCopyBiliName = () => {
    navigator.clipboard?.writeText(bilibiliAccount.title);
    showToastMsg(`已复制B站昵称: ${bilibiliAccount.title}`);
    setShowBiliGuide(true);
  };

  // Copy Bilibili Space URL
  const handleCopyBiliUrl = () => {
    navigator.clipboard?.writeText(bilibiliAccount.url);
    showToastMsg(`已复制B站主页链接`);
  };

  // Toggle account notification
  const toggleAccountNotice = (accId: 'main' | 'sub') => {
    setAccounts(prev =>
      prev.map(a => {
        if (a.id === accId) {
          const next = !a.notifyEnabled;
          showToastMsg(next ? `已开启【${a.name}】开播提醒` : `已关闭【${a.name}】开播提醒`);
          return { ...a, notifyEnabled: next };
        }
        return a;
      })
    );
  };

  // Handle subscribe click (wx.requestSubscribeMessage)
  const handleRequestSubscribe = () => {
    setShowWechatAuthModal(true);
  };

  const handleConfirmSubscribe = () => {
    setShowWechatAuthModal(false);
    setNoticeQuota(q => q + 1);
    showToastMsg('订阅成功！开播提醒次数 +1 次');
  };

  // Trigger test notification
  const triggerTestPush = (acc: AccountInfo) => {
    if (noticeQuota <= 0) {
      showToastMsg('当前开播提醒额度为 0，请先在首页增加提醒次数！');
      return;
    }
    setNoticeQuota(q => Math.max(0, q - 1));
    setWechatNotice({
      show: true,
      title: `微信服务通知 · ${acc.name} 开播啦！`,
      body: `主播已在抖音开播，复制抖音号【${acc.douyinId}】打开抖音直接搜索观看`
    });
    showToastMsg('已模拟发送微信服务通知！消耗 1 次额度');
  };

  // Run self diagnosis
  const runSelfDiagnosis = () => {
    setDiagnosticStatus('checking');
    setTimeout(() => {
      setDiagnosticStatus('ok');
      showToastMsg('✅ 诊断完成：网络通畅，微信订阅模板与推送通道正常！');
    }, 800);
  };

  // Handle open live action
  const handleOpenLive = (acc: AccountInfo) => {
    if (autoCopyOnClick) {
      navigator.clipboard?.writeText(acc.douyinId);
    }
    setCurrentGuideAccount(acc);
    setShowJumpGuide(true);
  };

  // Bilibili replay single account
  const bilibiliAccount = {
    title: '浮夸蔡哥不菜录播',
    platform: '哔哩哔哩',
    uid: '3493139209783649',
    desc: '浮夸蔡哥不菜录播 B站',
    url: 'https://space.bilibili.com/3493139209783649'
  };

  // FAQ List
  const faqList = [
    {
      q: '为什么每次点击只能增加一次提醒？',
      a: '这是微信小程序的官方安全与防骚扰机制（wx.requestSubscribeMessage 接口规定）。微信要求必须由用户主动点击授权一次，系统才下发一次开播推送凭证。每次主播开播微信下发通知后会消耗 1 次凭证。建议您在小程序多点几次把次数存满（上限 200 次）！'
    },
    {
      q: '为什么不能直接从小程序唤起跳转抖音 App？',
      a: '由于微信官方对外链跳转的安全生态限制，小程序内无法直接唤起抖音 App。您只需点击卡片上的【复制抖音号】或点击观看按钮，微信会自动将主播抖音号复制到剪贴板，打开抖音直接粘贴搜索即可秒进直播间！'
    },
    {
      q: '主播开播了，我却没有收到微信通知怎么办？',
      a: '请按以下步骤排查：\n1. 检查小程序首页剩余通知次数是否为 0，若为 0 请点击增加次数；\n2. 检查手机微信设置中「服务通知」是否开启了消息免打扰；\n3. 检查您是否在「设置」页面开启了「夜间免打扰」或「学生党模式」；\n4. 前往本页上方的「自助诊断工具」点击「检查订阅权限」。'
    },
    {
      q: '大号和小号可以分别设置开播提醒吗？',
      a: '可以！在首页监控卡片中，【浮夸（蔡哥不菜）】和【老蔡不老】分别配有独立的提醒开关，您可以按喜好自由开启或关闭。'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] font-sans antialiased flex flex-col items-center justify-start p-2 sm:p-4 selection:bg-[#2563EB] selection:text-white">
      {/* Global Toast */}
      {toast && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-50 bg-[#0F172A]/95 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-2xl border border-[#3B82F6]/40 flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-[#60A5FA]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Simulated WeChat Service Notification Popup (Top Screen Banner) */}
      {wechatNotice.show && (
        <div className="w-full max-w-[390px] mb-3 bg-white border-2 border-[#2563EB] rounded-2xl p-3.5 shadow-xl flex items-start justify-between gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5 border border-[#DBEAFE]">
              <BellRing className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.2 bg-[#2563EB] text-white text-[9px] font-bold rounded">微信服务通知</span>
                <p className="text-xs font-bold text-[#0F172A]">{wechatNotice.title}</p>
              </div>
              <p className="text-[11px] text-[#475569] mt-1 leading-snug">{wechatNotice.body}</p>
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => {
                    setWechatNotice(prev => ({ ...prev, show: false }));
                    handleOpenLive(accounts[0]);
                  }}
                  className="px-2.5 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[10px] font-bold rounded-lg flex items-center gap-1 transition shadow-xs"
                >
                  <Copy className="w-3 h-3" /> 复制抖音号去观看
                </button>
                <span className="text-[10px] text-[#94A3B8]">剩余额度: {noticeQuota}次</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setWechatNotice(prev => ({ ...prev, show: false }))}
            className="text-[#94A3B8] hover:text-[#0F172A] p-1 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Mini Program Phone Viewport (Clean Esports Light Theme: Crisp Blue & Pure White Card UI) */}
      <div className="w-full max-w-[390px] h-[820px] bg-[#F8FAFC] rounded-[42px] shadow-2xl shadow-[#64748B]/20 border-[6px] border-[#E2E8F0] flex flex-col relative overflow-hidden">
        
        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#0F172A] rounded-b-xl z-50 flex items-center justify-center">
          <div className="w-7 h-1 bg-[#334155] rounded-full"></div>
        </div>

        {/* Mini Program WeChat Top Navigation Bar */}
        <div className="pt-5 pb-2.5 px-4 bg-white/95 backdrop-blur shrink-0 flex items-center justify-between z-30 select-none border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#2563EB] shadow-xs shadow-[#2563EB]"></div>
            <span className="text-xs font-black tracking-wider text-[#0F172A]">
              {activeTab === 'status' && '蔡哥播了么'}
              {activeTab === 'replays' && '精彩瞬间'}
              {activeTab === 'settings' && '提醒设置'}
              {activeTab === 'help' && '帮助与自助诊断'}
            </span>
          </div>

          {/* WeChat Capsule Controls */}
          <div className="bg-[#F1F5F9] border border-[#CBD5E1] rounded-full px-2.5 py-1 flex items-center gap-2.5 text-[#64748B]">
            <button
              onClick={() => showToastMsg('微信小程序菜单')}
              className="hover:text-black text-xs font-bold leading-none"
            >
              ···
            </button>
            <span className="w-px h-3 bg-[#CBD5E1]"></span>
            <button
              onClick={() => showToastMsg('关闭小程序')}
              className="hover:text-black flex items-center justify-center"
            >
              <div className="w-3 h-3 rounded-full border border-[#64748B] flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-[#64748B]"></div>
              </div>
            </button>
          </div>
        </div>

        {/* SCROLLABLE MAIN CONTENT AREA */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-3.5 space-y-3.5 pb-20 custom-scrollbar">
          
          {/* =========================================================================
              PAGE 1: 状态 (HOME - COMPACT MERGED ACCOUNT CARD + NOTICE CHANNEL)
             ========================================================================= */}
          {activeTab === 'status' && (
            <div className="space-y-3.5">
              {/* TOP HERO BANNER: STREAMER BRANDED CARD */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE] to-[#BFDBFE]/60 p-4 border border-[#93C5FD]/60 overflow-hidden shadow-xs">
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#2563EB]/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="flex items-center justify-between relative z-10">
                  <div className="space-y-1 max-w-[200px]">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white text-[9px] font-black tracking-wider uppercase shadow-xs">
                        CAI WATCH
                      </span>
                      <span className="text-[10px] text-[#1E40AF] font-bold">24H 智能守候</span>
                    </div>

                    <h1 className="text-xl font-black text-[#0F172A] tracking-tight leading-tight pt-0.5">
                      蔡哥今天<span className="text-[#2563EB]">播了么？</span>
                    </h1>

                    <div className="flex items-center gap-1.5 text-[11px] text-[#334155] font-medium pt-0.5">
                      <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-ping"></span>
                      <span>双账号监控 · 开播微信弹窗</span>
                    </div>
                  </div>

                  {/* Streamer Avatar */}
                  <div className="flex flex-col items-center">
                    <StreamerAvatar className="w-16 h-16 rounded-2xl shadow-md shadow-[#2563EB]/15" />
                    <span className="mt-1 px-2 py-0.5 rounded-full bg-white text-[#16A34A] border border-[#BBF7D0] text-[8px] font-bold flex items-center gap-1 shadow-2xs">
                      <span className="w-1 h-1 rounded-full bg-[#16A34A]"></span>
                      正在守候
                    </span>
                  </div>
                </div>
              </div>

              {/* MERGED COMPACT ACCOUNTS CARD */}
              <div className="bg-white border-t-2 border-t-[#2563EB] border-x border-b border-[#E2E8F0] rounded-3xl p-4 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#2563EB]"></div>
                    <h3 className="text-xs font-black text-[#0F172A]">监控账号列表</h3>
                  </div>
                  <span className="text-[10px] text-[#64748B]">各账号分别开启提醒</span>
                </div>

                {/* Account Item 1: 浮夸（蔡哥不菜） */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <StreamerAvatar className="w-10 h-10 rounded-xl shrink-0" showBadge={true} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-nowrap">
                          <h4 className="text-[13px] font-black text-[#0F172A] whitespace-nowrap truncate">{accounts[0].name}</h4>
                          {accounts[0].isLive ? (
                            <span className="shrink-0 px-1.5 py-0.5 bg-[#EF4444] text-white rounded-md text-[9px] font-black flex items-center gap-0.5 shadow-2xs animate-pulse whitespace-nowrap">
                              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping shrink-0"></span>
                              直播中
                            </span>
                          ) : (
                            <span className="shrink-0 px-1.5 py-0.5 bg-[#E2E8F0] text-[#64748B] rounded-md text-[9px] font-bold whitespace-nowrap">
                              未开播
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-[#64748B] mt-0.5 whitespace-nowrap">
                          抖音号 · <span className="font-mono text-[#2563EB] font-bold">{accounts[0].douyinId}</span>
                        </p>
                      </div>
                    </div>

                    {/* Switch */}
                    <div className="flex items-center gap-1.5 shrink-0 pl-1">
                      <button
                        onClick={() => toggleAccountNotice('main')}
                        className={`w-9 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${
                          accounts[0].notifyEnabled ? 'bg-[#2563EB]' : 'bg-[#CBD5E1]'
                        }`}
                        title={accounts[0].notifyEnabled ? '已开提醒' : '已关提醒'}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                            accounts[0].notifyEnabled ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        ></div>
                      </button>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center gap-2 pt-1 border-t border-[#E2E8F0]/60">
                    <button
                      onClick={() => copyToClipboard(accounts[0].douyinId, '抖音号')}
                      className="flex-1 py-1.5 bg-white hover:bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition shadow-2xs whitespace-nowrap"
                    >
                      <Copy className="w-3 h-3" /> 复制抖音号
                    </button>
                    {accounts[0].isLive && (
                      <button
                        onClick={() => handleOpenLive(accounts[0])}
                        className="flex-1 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition shadow-xs whitespace-nowrap"
                      >
                        <Play className="w-3 h-3 fill-current" /> 去看直播
                      </button>
                    )}
                  </div>
                </div>

                {/* Account Item 2: 老蔡不老 */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <StreamerAvatar className="w-10 h-10 rounded-xl shrink-0" showBadge={true} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-nowrap">
                          <h4 className="text-[13px] font-black text-[#0F172A] whitespace-nowrap truncate">{accounts[1].name}</h4>
                          {accounts[1].isLive ? (
                            <span className="shrink-0 px-1.5 py-0.5 bg-[#EF4444] text-white rounded-md text-[9px] font-black flex items-center gap-0.5 shadow-2xs animate-pulse whitespace-nowrap">
                              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping shrink-0"></span>
                              直播中
                            </span>
                          ) : (
                            <span className="shrink-0 px-1.5 py-0.5 bg-[#E2E8F0] text-[#64748B] rounded-md text-[9px] font-bold whitespace-nowrap">
                              未开播
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-[#64748B] mt-0.5 whitespace-nowrap">
                          抖音号 · <span className="font-mono text-[#D97706] font-bold">{accounts[1].douyinId}</span>
                        </p>
                      </div>
                    </div>

                    {/* Switch */}
                    <div className="flex items-center gap-1.5 shrink-0 pl-1">
                      <button
                        onClick={() => toggleAccountNotice('sub')}
                        className={`w-9 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${
                          accounts[1].notifyEnabled ? 'bg-[#2563EB]' : 'bg-[#CBD5E1]'
                        }`}
                        title={accounts[1].notifyEnabled ? '已开提醒' : '已关提醒'}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                            accounts[1].notifyEnabled ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        ></div>
                      </button>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center gap-2 pt-1 border-t border-[#E2E8F0]/60">
                    <button
                      onClick={() => copyToClipboard(accounts[1].douyinId, '抖音号')}
                      className="w-full py-1.5 bg-white hover:bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition shadow-2xs whitespace-nowrap"
                    >
                      <Copy className="w-3 h-3" /> 复制抖音号
                    </button>
                  </div>
                </div>
              </div>

              {/* CARD: 微信开播订阅通知次数管理 */}
              <div className="bg-white border-t-2 border-t-[#2563EB] border-x border-b border-[#E2E8F0] rounded-3xl p-4 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#DBEAFE]">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#0F172A]">微信订阅消息通道</h4>
                      <p className="text-[10px] text-[#64748B]">下发微信官方服务通知</p>
                    </div>
                  </div>

                  <span className="text-[10px] text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded-full border border-[#BFDBFE] font-bold">
                    微信官方机制
                  </span>
                </div>

                {/* Big Number Count */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-3 text-center">
                  <p className="text-[11px] text-[#64748B]">
                    剩余开播通知次数（上限 200 次）
                  </p>
                  <div className="text-4xl font-black text-[#2563EB] tracking-tight my-0.5">
                    {noticeQuota}
                  </div>
                  <p className="text-[9px] text-[#94A3B8]">
                    (受微信规则限制，每次开播下发微信通知消耗 1 次额度)
                  </p>
                </div>

                {/* THE MAIN ACTION BUTTON: 增加开播提醒次数 */}
                <button
                  onClick={handleRequestSubscribe}
                  className="w-full py-3 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:brightness-105 active:scale-98 text-white rounded-2xl font-black text-xs shadow-md shadow-[#2563EB]/25 transition flex items-center justify-center gap-2"
                >
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-white flex items-center justify-center">
                    <Plus className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <span>增加开播提醒次数</span>
                </button>
              </div>
            </div>
          )}

          {/* =========================================================================
              PAGE 2: 精彩瞬间 (REPLAYS - EXCLUSIVELY BILIBILI UID 3493139209783649)
             ========================================================================= */}
          {activeTab === 'replays' && (
            <div className="space-y-3.5">
              {/* Header Info */}
              <div className="flex items-start justify-between px-1">
                <div>
                  <span className="text-[9px] font-black text-[#2563EB] tracking-wider uppercase">
                    REPLAYS & HIGHLIGHTS
                  </span>
                  <h2 className="text-base font-black text-[#0F172A]">精彩瞬间</h2>
                  <p className="text-[10px] text-[#64748B]">主播高清全程录播与高光切片主页</p>
                </div>
                <div className="w-9 h-9 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#DBEAFE] shadow-2xs">
                  <Film className="w-4 h-4" />
                </div>
              </div>

              {/* Bilibili Card - Exact layout matching reference image with smart Scheme 1 Copy actions */}
              <div className="bg-white rounded-3xl p-4 shadow-sm space-y-3.5 relative overflow-hidden border border-[#F1F5F9]">
                {/* Top Row: Avatar on Left, Bilibili Pill Badge on Right */}
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-xs bg-[#EFF6FF] shrink-0">
                    <StreamerAvatar className="w-full h-full rounded-full border-none" />
                  </div>
                  <span className="px-3 py-1 bg-[#FF6699] text-white text-xs font-bold rounded-full shadow-xs tracking-wide">
                    哔哩哔哩
                  </span>
                </div>

                {/* Account Title */}
                <div>
                  <h3 className="text-base font-black text-[#0F172A] tracking-tight">
                    {bilibiliAccount.title}
                  </h3>
                </div>

                {/* UID Row: Pill with 账号 / UID: xxxx and green 复制 button */}
                <div className="bg-[#F8FAFC] px-3.5 py-2.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#64748B] font-medium">账号 / UID:</span>
                    <span className="font-mono font-black text-[#0F172A] tracking-wide text-[13px]">{bilibiliAccount.uid}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(bilibiliAccount.uid, 'B站UID')}
                    className="px-2.5 py-0.5 bg-[#D1FAE5] hover:bg-[#A7F3D0] active:scale-95 text-[#059669] rounded-md font-black text-xs transition flex items-center gap-1"
                  >
                    复制
                  </button>
                </div>

                {/* Introduction Row */}
                <div className="text-xs text-[#334155] flex items-center gap-2 pt-0.5">
                  <span className="text-[#64748B]">介绍:</span>
                  <span className="text-[#334155] font-medium">{bilibiliAccount.desc}</span>
                </div>

                {/* Action Buttons for Scheme 1: 复制昵称去B站搜 & 复制主页链接 */}
                <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#F1F5F9]">
                  <button
                    onClick={handleCopyBiliName}
                    className="py-2.5 bg-[#FF6699] hover:bg-[#E05587] active:scale-98 text-white rounded-xl text-xs font-black shadow-xs transition flex items-center justify-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>复制昵称去B站搜</span>
                  </button>
                  <button
                    onClick={handleCopyBiliUrl}
                    className="py-2.5 bg-[#FFF0F5] hover:bg-[#FFE4EE] text-[#FF6699] border border-[#FFD2E2] rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>复制主页链接</span>
                  </button>
                </div>
              </div>

              {/* Helpful Tips Card - 3-Step Search Guide */}
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-4 shadow-sm space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-[#D97706]" />
                  <h4 className="text-xs font-bold text-[#0F172A]">B站快速直达指引（3步秒找到）</h4>
                </div>
                <div className="space-y-1.5 text-[11px] text-[#475569] leading-relaxed bg-[#F8FAFC] p-3 rounded-2xl border border-[#E2E8F0]">
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#FF6699] text-white text-[9px] font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <p>点击上方 <strong className="text-[#FF6699]">【复制昵称去B站搜】</strong> 按钮，已自动复制主播名字；</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#FF6699] text-white text-[9px] font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <p>打开哔哩哔哩 App 顶部搜索框粘贴搜索；</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#FF6699] text-white text-[9px] font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
                    <p>切换到搜索结果顶部的 <strong className="text-[#0F172A]">【用户】</strong> 分类栏，即可直接找到并关注！</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              PAGE 3: 设置 (SETTINGS - RICH CUSTOMIZATION & NOTIFICATION PREFERENCES)
             ========================================================================= */}
          {activeTab === 'settings' && (
            <div className="space-y-3.5">
              {/* Header Info */}
              <div className="flex items-start justify-between px-1">
                <div>
                  <span className="text-[9px] font-black text-[#2563EB] tracking-wider uppercase">
                    PREFERENCES
                  </span>
                  <h2 className="text-base font-black text-[#0F172A]">提醒设置</h2>
                  <p className="text-[10px] text-[#64748B]">个性化定制推送时段与开播检测策略</p>
                </div>
                <div className="w-9 h-9 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#DBEAFE] shadow-2xs">
                  <Settings className="w-4 h-4" />
                </div>
              </div>

              {/* CARD 1: 勿扰与免打扰时段控制 */}
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-4 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                    <Moon className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-xs font-black text-[#0F172A]">推送时段与免打扰</h3>
                </div>

                {/* DND Toggle */}
                <div className="flex items-center justify-between py-1 border-t border-[#F1F5F9] pt-2">
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A]">夜间免打扰模式</h4>
                    <p className="text-[10px] text-[#64748B]">夜间时段暂停接收微信服务通知</p>
                  </div>
                  <button
                    onClick={() => {
                      setDndEnabled(!dndEnabled);
                      showToastMsg(dndEnabled ? '已关闭夜间免打扰' : '已开启夜间免打扰');
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                      dndEnabled ? 'bg-[#2563EB]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        dndEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    ></div>
                  </button>
                </div>

                {dndEnabled && (
                  <div className="bg-[#F8FAFC] p-3 rounded-2xl border border-[#E2E8F0] space-y-2 animate-in fade-in">
                    <p className="text-[10px] text-[#64748B] font-bold">免打扰时间区间</p>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] text-xs">
                        <span className="text-[#94A3B8] text-[10px]">开始</span>
                        <span className="font-mono font-bold text-[#0F172A]">{dndStartTime}</span>
                      </div>
                      <div className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] text-xs">
                        <span className="text-[#94A3B8] text-[10px]">结束</span>
                        <span className="font-mono font-bold text-[#0F172A]">{dndEndTime}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Student Mode */}
                <div className="flex items-center justify-between py-1 border-t border-[#F1F5F9] pt-2">
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A]">学生党周末模式</h4>
                    <p className="text-[10px] text-[#64748B]">工作日安静上课，仅周五晚及周末推送</p>
                  </div>
                  <button
                    onClick={() => {
                      setStudentModeEnabled(!studentMode);
                      showToastMsg(studentMode ? '已恢复全天提醒' : '已开启学生党周末模式');
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                      studentMode ? 'bg-[#2563EB]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        studentMode ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    ></div>
                  </button>
                </div>
              </div>

              {/* CARD 2: 提醒策略与交互习惯 */}
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-4 shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                    <Sliders className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-xs font-black text-[#0F172A]">推送机制与快捷习惯</h3>
                </div>

                {/* Auto Copy */}
                <div className="flex items-center justify-between py-1 border-t border-[#F1F5F9] pt-2">
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A]">点击直接自动复制抖音号</h4>
                    <p className="text-[10px] text-[#64748B]">点击卡片时自动写入系统剪贴板</p>
                  </div>
                  <button
                    onClick={() => {
                      setAutoCopyOnClick(!autoCopyOnClick);
                      showToastMsg(autoCopyOnClick ? '已关闭自动复制' : '已开启点击自动复制');
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                      autoCopyOnClick ? 'bg-[#2563EB]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        autoCopyOnClick ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    ></div>
                  </button>
                </div>

                {/* Double check push */}
                <div className="flex items-center justify-between py-1 border-t border-[#F1F5F9] pt-2">
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A]">智能防漏提醒（双通道校验）</h4>
                    <p className="text-[10px] text-[#64748B]">开播后进行二次轮询校验，防止漏发</p>
                  </div>
                  <button
                    onClick={() => {
                      setDoubleCheckPush(!doubleCheckPush);
                      showToastMsg(doubleCheckPush ? '已关闭双通道校验' : '已开启双通道校验');
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                      doubleCheckPush ? 'bg-[#2563EB]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        doubleCheckPush ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    ></div>
                  </button>
                </div>

                {/* High Speed Frequency */}
                <div className="flex items-center justify-between py-1 border-t border-[#F1F5F9] pt-2">
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A]">高频极速监测引擎</h4>
                    <p className="text-[10px] text-[#64748B]">云端轮询开播状态周期（毫秒级）</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-[10px] font-bold border border-[#BFDBFE]">
                    30 秒极速轮询
                  </span>
                </div>
              </div>

              {/* CARD 3: 提醒状态提示 */}
              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-3 flex items-start gap-2.5 text-xs text-[#1E40AF]">
                <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  提示：如需测试推送效果或检测权限，可随时前往底部【帮助】中的「自助诊断工具」进行一键检测。
                </p>
              </div>
            </div>
          )}

          {/* =========================================================================
              PAGE 4: 帮助中心 (HELP & DIAGNOSTIC TOOLS - 3 DIAGNOSTIC TOOLS + FAQS)
             ========================================================================= */}
          {activeTab === 'help' && (
            <div className="space-y-3.5">
              {/* Header Info */}
              <div className="flex items-start justify-between px-1">
                <div>
                  <span className="text-[9px] font-black text-[#2563EB] tracking-wider uppercase">
                    HELP & DIAGNOSTICS
                  </span>
                  <h2 className="text-base font-black text-[#0F172A]">帮助与诊断</h2>
                  <p className="text-[10px] text-[#64748B]">自助诊断工具与常见问题答疑</p>
                </div>
                <div className="w-9 h-9 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#DBEAFE] shadow-2xs">
                  <HelpCircle className="w-4 h-4" />
                </div>
              </div>

              {/* CARD 1: 自助诊断工具 (还原图片 3 项功能，置于帮助中心最上方) */}
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-4 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#94A3B8] font-bold block">点击检查</span>
                    <h3 className="text-sm font-black text-[#0F172A]">自助诊断工具</h3>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFF1F0] text-[#E0533C] text-[10px] font-bold border border-[#FAD3BC]">
                    3 项功能
                  </span>
                </div>

                <div className="space-y-2 divide-y divide-[#F1F5F9] pt-1">
                  {/* Tool 1: 检查订阅权限 */}
                  <button
                    onClick={runSelfDiagnosis}
                    className="w-full flex items-center justify-between py-2 text-left hover:bg-[#F8FAFC] rounded-xl px-1 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center border border-[#A7F3D0]">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#0F172A]">检查订阅权限</h4>
                        <p className="text-[10px] text-[#64748B] mt-0.5">检查通知权限是否正常开启</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                  </button>

                  {/* Tool 2: 测试通知 */}
                  <button
                    onClick={() => triggerTestPush(accounts[0])}
                    className="w-full flex items-center justify-between py-2 text-left hover:bg-[#F8FAFC] rounded-xl px-1 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#FFFBEB] text-[#D97706] flex items-center justify-center border border-[#FDE68A]">
                        <Bell className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#0F172A]">测试通知</h4>
                        <p className="text-[10px] text-[#64748B] mt-0.5">发送真实通知，将消耗 1 次对应额度</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                  </button>

                  {/* Tool 3: 清除本地缓存 */}
                  <button
                    onClick={() => {
                      localStorage?.clear();
                      showToastMsg('🧹 本地缓存已清除完毕！');
                    }}
                    className="w-full flex items-center justify-between py-2 text-left hover:bg-[#F8FAFC] rounded-xl px-1 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#F1F5F9] text-[#475569] flex items-center justify-center border border-[#CBD5E1]">
                        <Trash2 className="w-5 h-5 text-[#E0533C]" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#0F172A]">清除本地缓存</h4>
                        <p className="text-[10px] text-[#64748B] mt-0.5">修复本机登录或显示异常</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                  </button>
                </div>
              </div>

              {/* CARD 2: 常见问题解答列表 */}
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-4 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black text-[#0F172A]">常见问题（点击展开）</h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[10px] font-bold border border-[#DBEAFE]">
                    {faqList.length} 个解答
                  </span>
                </div>

                <div className="space-y-2 divide-y divide-[#F1F5F9]">
                  {faqList.map((item, idx) => (
                    <div key={idx} className="pt-2">
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                        className="w-full flex items-center justify-between text-left py-1"
                      >
                        <span className="text-xs font-bold text-[#0F172A] flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[10px] flex items-center justify-center font-bold">
                            Q
                          </span>
                          {item.q}
                        </span>
                        {expandedFaq === idx ? (
                          <ChevronDown className="w-4 h-4 text-[#2563EB]" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                        )}
                      </button>

                      {expandedFaq === idx && (
                        <div className="p-3 mt-1.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] text-[#475569] leading-relaxed whitespace-pre-line animate-in fade-in">
                          {item.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* CARD 3: 粉丝反馈与交流 */}
              <div className="bg-white border border-[#E2E8F0] rounded-3xl p-4 shadow-sm space-y-2.5">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#2563EB]" />
                  <h4 className="text-xs font-bold text-[#0F172A]">粉丝交流与反馈</h4>
                </div>
                <p className="text-[11px] text-[#64748B] leading-relaxed">
                  如有更多功能建议或开播提醒异常，欢迎在水友群内反馈给管理人员，我们将第一时间优化处理。
                </p>
              </div>
            </div>
          )}
        </div>

        {/* =========================================================================
            BOTTOM 4 TABS: 状态 | 精彩瞬间 | 设置 | 帮助
           ========================================================================= */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur border-t border-[#E2E8F0] px-3 flex items-center justify-around z-40 select-none">
          {/* Tab 1: 状态 */}
          <button
            onClick={() => setActiveTab('status')}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition ${
              activeTab === 'status' ? 'text-[#2563EB]' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <div className={`p-1 rounded-xl transition ${activeTab === 'status' ? 'bg-[#EFF6FF]' : ''}`}>
              <Radio className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">状态</span>
          </button>

          {/* Tab 2: 精彩瞬间 */}
          <button
            onClick={() => setActiveTab('replays')}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition ${
              activeTab === 'replays' ? 'text-[#2563EB]' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <div className={`p-1 rounded-xl transition ${activeTab === 'replays' ? 'bg-[#EFF6FF]' : ''}`}>
              <Play className="w-4 h-4 fill-current" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">精彩瞬间</span>
          </button>

          {/* Tab 3: 设置 */}
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition ${
              activeTab === 'settings' ? 'text-[#2563EB]' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <div className={`p-1 rounded-xl transition ${activeTab === 'settings' ? 'bg-[#EFF6FF]' : ''}`}>
              <Settings className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">设置</span>
          </button>

          {/* Tab 4: 帮助 */}
          <button
            onClick={() => setActiveTab('help')}
            className={`flex flex-col items-center justify-center flex-1 py-1 transition ${
              activeTab === 'help' ? 'text-[#2563EB]' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <div className={`p-1 rounded-xl transition ${activeTab === 'help' ? 'bg-[#EFF6FF]' : ''}`}>
              <HelpCircle className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold mt-0.5">帮助</span>
          </button>
        </div>

        {/* =========================================================================
            NATIVE WECHAT SUBSCRIBE AUTHORIZATION DIALOG (wx.requestSubscribeMessage)
           ========================================================================= */}
        {showWechatAuthModal && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-end justify-center animate-in fade-in">
            <div className="w-full bg-white rounded-t-3xl p-5 space-y-4 shadow-2xl border-t border-[#E2E8F0] animate-in slide-in-from-bottom-5">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#07C160] text-white flex items-center justify-center text-xs font-black">
                    微
                  </div>
                  <span className="text-xs font-bold text-[#0F172A]">微信服务通知申请</span>
                </div>
                <button
                  onClick={() => setShowWechatAuthModal(false)}
                  className="text-[#94A3B8] hover:text-[#0F172A]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-[#0F172A] font-bold">
                  申请获取以下服务通知权限（点击允许增加 1 次提醒额度）：
                </p>
                <div className="bg-[#F8FAFC] p-3 rounded-2xl border border-[#E2E8F0] space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
                    <span>直播开播提醒通知</span>
                    <span className="text-[10px] text-[#07C160] bg-[#ECFDF5] px-1.5 py-0.5 rounded border border-[#A7F3D0]">
                      一次性订阅
                    </span>
                  </div>
                  <p className="text-[10px] text-[#64748B]">
                    当蔡哥在抖音开播时，微信服务通知将给您发送开播提醒。
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  onClick={() => setShowWechatAuthModal(false)}
                  className="py-2.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#64748B] rounded-xl text-xs font-bold transition"
                >
                  取消
                </button>
                <button
                  onClick={handleConfirmSubscribe}
                  className="py-2.5 bg-[#07C160] hover:bg-[#059669] text-white rounded-xl text-xs font-bold transition shadow-xs"
                >
                  允许并增加 (+1)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            JUMP GUIDE MODAL (抖音号已复制，打开抖音搜索观看)
           ========================================================================= */}
        {showJumpGuide && currentGuideAccount && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="w-full bg-white rounded-3xl p-5 space-y-4 shadow-2xl border border-[#E2E8F0] animate-in zoom-in-95">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-[#0F172A] text-white flex items-center justify-center text-xs font-black">
                    抖
                  </div>
                  <h3 className="text-xs font-black text-[#0F172A]">抖音号已自动复制</h3>
                </div>
                <button
                  onClick={() => setShowJumpGuide(false)}
                  className="text-[#94A3B8] hover:text-[#0F172A]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#EFF6FF] p-3 rounded-2xl border border-[#BFDBFE] space-y-1.5">
                <p className="text-[11px] text-[#1E40AF] font-bold">
                  【{currentGuideAccount.name}】抖音号:
                </p>
                <div className="text-center py-2 bg-white rounded-xl border border-[#93C5FD]">
                  <span className="font-mono text-base font-black text-[#2563EB] tracking-wider">
                    {currentGuideAccount.douyinId}
                  </span>
                </div>
                <p className="text-[10px] text-[#64748B] text-center">
                  已成功写入手机剪贴板！
                </p>
              </div>

              <div className="space-y-1 text-[11px] text-[#475569]">
                <p className="font-bold text-[#0F172A]">观看指引：</p>
                <p>1. 打开【抖音】App</p>
                <p>2. 点击右上角 🔍 搜索框并粘贴</p>
                <p>3. 点击搜索结果即可秒进直播间！</p>
              </div>

              <button
                onClick={() => setShowJumpGuide(false)}
                className="w-full py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl text-xs font-bold transition shadow-xs"
              >
                我知道了，去打开抖音
              </button>
            </div>
          </div>
        )}

        {/* =========================================================================
            BILIBILI SEARCH GUIDE MODAL (3-Step Search Guide)
           ========================================================================= */}
        {showBiliGuide && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in">
            <div className="w-full bg-white rounded-3xl p-5 space-y-4 shadow-2xl border border-[#E2E8F0] animate-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-[#FF6699] text-white flex items-center justify-center text-xs font-black">
                    B
                  </div>
                  <h3 className="text-xs font-black text-[#0F172A]">B站昵称已自动复制</h3>
                </div>
                <button
                  onClick={() => setShowBiliGuide(false)}
                  className="text-[#94A3B8] hover:text-[#0F172A]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#FFF0F5] p-3 rounded-2xl border border-[#FFD2E2] space-y-1.5 text-center">
                <p className="text-[11px] text-[#FF6699] font-bold">
                  已复制主播 B 站昵称
                </p>
                <div className="py-2 bg-white rounded-xl border border-[#FFCCD9]">
                  <span className="text-sm font-black text-[#0F172A] tracking-wider">
                    {bilibiliAccount.title}
                  </span>
                </div>
                <p className="text-[10px] text-[#64748B]">
                  已成功写入手机剪贴板！
                </p>
              </div>

              <div className="space-y-2 text-[11px] text-[#475569] bg-[#F8FAFC] p-3 rounded-2xl border border-[#E2E8F0]">
                <p className="font-bold text-[#0F172A] text-xs">🔍 B站 3 步秒进指南：</p>
                <div className="space-y-1 text-[11px]">
                  <p>1. 打开【哔哩哔哩 (B站)】App</p>
                  <p>2. 点击顶部搜索框并长按【粘贴】</p>
                  <p>3. 切换至搜索结果顶部【用户】栏，直接点击进入主页！</p>
                </div>
              </div>

              <button
                onClick={() => setShowBiliGuide(false)}
                className="w-full py-2.5 bg-[#FF6699] hover:bg-[#E05587] text-white rounded-xl text-xs font-bold transition shadow-xs"
              >
                我知道了，去打开哔哩哔哩
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
