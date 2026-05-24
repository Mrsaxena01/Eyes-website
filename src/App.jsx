import { useState, useEffect, useRef } from 'react';
import {
    ConfigProvider,
    Layout,
    Button,
    Row,
    Col,
    Card,
    Form,
    Input,
    Select,
    DatePicker,
    Typography,
    Tag,
    Rate,
    Divider,
    Statistic,
    Drawer,
    Grid,
    Space,
    Affix,
} from 'antd';
import {
    MenuOutlined,
    CalendarOutlined,
    CheckCircleFilled,
    WhatsAppOutlined,
    ArrowRightOutlined,
    CloseOutlined,
    EyeOutlined,
    ThunderboltOutlined,
    SafetyOutlined,
    ExperimentOutlined,
    StarOutlined,
    TeamOutlined,
    PhoneOutlined,
    EnvironmentOutlined,
    MedicineBoxOutlined,
} from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { useBreakpoint } = Grid;

/* ─── DESIGN TOKENS ─────────────────────────────────── */
const T = {
    bg0: '#000000',
    bg1: '#0A0A0A',
    bg2: '#111111',
    bg3: '#1A1A1A',
    bg4: '#222222',
    border: 'rgba(255,255,255,0.08)',
    border2: 'rgba(255,255,255,0.14)',
    white: '#FFFFFF',
    gray1: '#F5F5F7',
    gray2: '#A1A1AA',
    gray3: '#71717A',
    cyan: '#06B6D4',
    cyanDim: 'rgba(6,182,212,0.15)',
    blue: '#3B82F6',
    blueDim: 'rgba(59,130,246,0.15)',
    violet: '#8B5CF6',
    gold: '#F59E0B',
    green: '#10B981',
    red: '#EF4444',
};

const THEME = {
    token: {
        colorPrimary: '#06B6D4',
        colorPrimaryHover: '#0891B2',
        colorBgBase: '#000000',
        fontFamily: "'SF Pro Display', 'Outfit', system-ui, sans-serif",
        borderRadius: 14,
        colorBorder: 'rgba(255,255,255,0.08)',
        colorText: '#F5F5F7',
        colorTextSecondary: '#A1A1AA',
        colorBgContainer: '#111111',
        colorBgElevated: '#1A1A1A',
    },
    components: {
        Button: { primaryColor: '#000000', fontWeight: 700 },
        Input: {
            colorBgContainer: '#1A1A1A',
            colorBorder: 'rgba(255,255,255,0.1)',
            colorText: '#F5F5F7',
        },
        Select: {
            colorBgContainer: '#1A1A1A',
            colorBorder: 'rgba(255,255,255,0.1)',
            colorText: '#F5F5F7',
        },
        DatePicker: {
            colorBgContainer: '#1A1A1A',
            colorBorder: 'rgba(255,255,255,0.1)',
            colorText: '#F5F5F7',
        },
        Card: {
            colorBgContainer: '#111111',
            colorBorderSecondary: 'rgba(255,255,255,0.08)',
        },
        Form: { labelColor: '#71717A' },
        Drawer: { colorBgElevated: '#0A0A0A' },
    },
};

/* ─── DATA ───────────────────────────────────────────── */
const services = [
    {
        icon: <EyeOutlined />,
        name: 'Comprehensive Eye Exam',
        desc: 'Full diagnostic check including vision acuity, eye pressure, and retinal examination.',
        price: '₹400',
    },
    {
        icon: <ExperimentOutlined />,
        name: 'Retina Evaluation',
        desc: 'Advanced OCT scan for diabetic retinopathy and macular degeneration detection.',
        price: '₹1,200',
    },
    {
        icon: <SafetyOutlined />,
        name: 'Cataract Surgery',
        desc: 'Phacoemulsification with premium IOL. Day care, rapid recovery.',
        price: '₹18,000',
    },
    {
        icon: <ThunderboltOutlined />,
        name: 'LASIK Surgery',
        desc: 'Bladeless Femto-LASIK for permanent correction of myopia, hyperopia, astigmatism.',
        price: '₹30,000',
    },
    {
        icon: <StarOutlined />,
        name: 'Prescription & Lenses',
        desc: 'Complete eye testing with spectacles, contact lenses and low vision aids.',
        price: '₹150',
    },
    {
        icon: <TeamOutlined />,
        name: 'Pediatric Eye Care',
        desc: 'Squint correction, amblyopia treatment and vision screening for children.',
        price: '₹300',
    },
];

const lasikSteps = [
    {
        n: '01',
        title: 'Screening',
        desc: 'Corneal mapping, pachymetry and complete eligibility assessment in 45 minutes.',
    },
    {
        n: '02',
        title: 'Consultation',
        desc: 'Dr. Neha reviews reports, explains the procedure and sets your expectations.',
    },
    {
        n: '03',
        title: 'Procedure',
        desc: '15-minute bladeless laser. Painless, no injections, no stitches, walk out same day.',
    },
    {
        n: '04',
        title: 'Recovery',
        desc: 'Vision clears within 24 hours. Follow-ups at 1 day, 1 week and 1 month.',
    },
];

const eligibility = [
    { ok: true, text: 'Age 18 or above' },
    { ok: true, text: 'Stable prescription for 1+ year' },
    { ok: true, text: 'Adequate corneal thickness' },
    { ok: true, text: 'No active eye disease' },
    { ok: false, text: 'Pregnant or breastfeeding' },
    { ok: false, text: 'Severe dry eye condition' },
];

const testimonials = [
    {
        stars: 5,
        quote: 'Got LASIK by Dr. Neha — -4.5 power in both eyes, now absolutely zero. I could see clearly the very next morning. Life changing.',
        name: 'Ananya Sharma',
        city: 'Patna',
    },
    {
        stars: 5,
        quote: "My mother's cataract surgery was flawless. Premium lens, clean OT, professional staff. Her vision is sharper than it's been in decades.",
        name: 'Vikram Singh',
        city: 'Muzaffarpur',
    },
    {
        stars: 5,
        quote: 'Brought my daughter for squint. Dr. Neha was incredibly gentle. Treated with exercises and glasses — almost fully corrected now.',
        name: 'Priya Gupta',
        city: 'Bhagalpur',
    },
];

const equipment = [
    'Zeiss LASIK Laser',
    'OCT Scanner',
    'Slit Lamp Bio',
    'Corneal Topographer',
    'Pachymeter',
    'Digital Retina Cam',
];

const testSlots = [
    '9:00 AM',
    '10:00 AM',
    '11:00 AM',
    '2:00 PM',
    '3:00 PM',
    '5:00 PM',
];

const navItems = [
    { key: 'services', label: 'Services' },
    { key: 'lasik', label: 'LASIK' },
    { key: 'booking', label: 'Book Test' },
    { key: 'doctor', label: 'Doctor' },
    { key: 'reviews', label: 'Reviews' },
];

/* ─── COMPONENT ──────────────────────────────────────── */
export default function App() {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [form] = Form.useForm();
    const [submitted, setSubmitted] = useState(false);
    const [selTest, setSelTest] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const screens = useBreakpoint();
    const isMobile = !screens.md;
    const isTablet = screens.md && !screens.lg;

    useEffect(() => {
        /* fonts */
        const link = document.createElement('link');
        link.href =
            'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap';
        link.rel = 'stylesheet';
        document.head.appendChild(link);

        /* scroll */
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setDrawerOpen(false);
    };

    const handleSubmit = () => {
        setSubmitted(true);
        form.resetFields();
        setTimeout(() => setSubmitted(false), 5000);
    };

    /* ─── RENDER ─── */
    return (
        <ConfigProvider theme={THEME}>
            {/* ══ GLOBAL STYLES ══════════════════════════════ */}
            <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #000 !important; color: #F5F5F7; font-family: 'Outfit', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }

        /* scrollbar */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }

        /* nav pill links */
        .nav-link { font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.55); cursor: pointer; padding: 6px 14px; border-radius: 100px; transition: all 0.2s; letter-spacing: 0.01em; }
        .nav-link:hover { color: #fff; background: rgba(255,255,255,0.07); }

        /* section label */
        .sec-label { font-size: 11px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: ${T.cyan}; display: block; margin-bottom: 14px; }

        /* glass card */
        .glass { background: rgba(255,255,255,0.04) !important; border: 1px solid rgba(255,255,255,0.08) !important; backdrop-filter: blur(12px); }
        .glass-hover { transition: all 0.3s ease; }
        .glass-hover:hover { background: rgba(255,255,255,0.07) !important; border-color: rgba(255,255,255,0.16) !important; transform: translateY(-4px); }

        /* service icon */
        .svc-icon { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 18px; transition: all 0.3s; }

        /* orb animations */
        @keyframes spin    { to { transform: rotate(360deg); } }
        @keyframes spinrev { to { transform: rotate(-360deg); } }
        @keyframes floatY  { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes glow    { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes fadeUp  { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }

        .float-anim { animation: floatY 4s ease-in-out infinite; }
        .glow-anim  { animation: glow 3s ease-in-out infinite; }
        .ring1 { animation: spin 24s linear infinite; }
        .ring2 { animation: spinrev 36s linear infinite; }

        /* lasik step */
        .lasik-step { display: flex; gap: 20px; align-items: flex-start; padding: 24px 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
        .lasik-step:last-child { border-bottom: none; padding-bottom: 0; }
        .step-num { font-family: 'Outfit', sans-serif; font-size: 28px; font-weight: 800; color: transparent; background: linear-gradient(135deg, ${T.cyan}, ${T.blue}); -webkit-background-clip: text; background-clip: text; flex-shrink: 0; line-height: 1; min-width: 48px; }

        /* eligibility */
        .elig-row { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 14px; color: rgba(255,255,255,0.75); }
        .elig-row:last-child { border-bottom: none; }
        .elig-yes { width: 22px; height: 22px; border-radius: 50%; background: ${T.green}; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #000; font-weight: 800; flex-shrink: 0; }
        .elig-no  { width: 22px; height: 22px; border-radius: 50%; background: ${T.red}; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #fff; font-weight: 800; flex-shrink: 0; }

        /* test type card */
        .test-card { cursor: pointer; border-radius: 16px !important; border: 1.5px solid rgba(255,255,255,0.08) !important; background: rgba(255,255,255,0.04) !important; transition: all 0.2s ease; }
        .test-card:hover { border-color: ${T.cyan}60 !important; background: rgba(6,182,212,0.06) !important; }
        .test-card.selected { border-color: ${T.cyan} !important; background: rgba(6,182,212,0.1) !important; }

        /* cred row */
        .cred-row { display: flex; align-items: center; gap: 12px; padding: 11px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 14px; color: rgba(255,255,255,0.8); font-weight: 500; }
        .cred-row:last-child { border-bottom: none; }

        /* testi card */
        .testi-card { border-radius: 20px !important; background: rgba(255,255,255,0.04) !important; border: 1px solid rgba(255,255,255,0.08) !important; transition: all 0.3s; }
        .testi-card:hover { background: rgba(255,255,255,0.07) !important; border-color: rgba(255,255,255,0.16) !important; transform: translateY(-4px); }

        /* contact card */
        .contact-card { border-radius: 18px !important; background: rgba(255,255,255,0.04) !important; border: 1px solid rgba(255,255,255,0.08) !important; text-align: center; transition: all 0.2s; }
        .contact-card:hover { background: rgba(255,255,255,0.07) !important; }

        /* form */
        .ant-input, .ant-input-affix-wrapper, .ant-select-selector, .ant-picker { background: rgba(255,255,255,0.05) !important; border-color: rgba(255,255,255,0.1) !important; color: #F5F5F7 !important; border-radius: 10px !important; }
        .ant-input::placeholder, .ant-select-selection-placeholder, .ant-picker-input input::placeholder { color: rgba(255,255,255,0.3) !important; }
        .ant-input:focus, .ant-select-selector:focus, .ant-picker-focused { border-color: ${T.cyan} !important; box-shadow: 0 0 0 2px ${T.cyanDim} !important; }
        .ant-select-dropdown { background: #1A1A1A !important; border: 1px solid rgba(255,255,255,0.1) !important; }
        .ant-select-item { color: rgba(255,255,255,0.75) !important; }
        .ant-select-item-option-active, .ant-select-item-option-selected { background: rgba(6,182,212,0.12) !important; color: ${T.cyan} !important; }
        .ant-picker-panel-container { background: #1A1A1A !important; border: 1px solid rgba(255,255,255,0.1) !important; }
        .ant-picker-header, .ant-picker-body, .ant-picker-footer { background: #1A1A1A !important; color: #F5F5F7 !important; }
        .ant-picker-cell-in-view { color: #F5F5F7 !important; }
        .ant-form-item-label > label { color: rgba(255,255,255,0.4) !important; font-size: 11px !important; font-weight: 700 !important; letter-spacing: 0.1em; text-transform: uppercase; }
        .ant-input-textarea textarea { background: rgba(255,255,255,0.05) !important; border-color: rgba(255,255,255,0.1) !important; color: #F5F5F7 !important; border-radius: 10px !important; }

        /* wa button */
        .wa-btn { position: fixed; bottom: 28px; right: 28px; z-index: 999; width: 56px; height: 56px; border-radius: 50%; background: #25D366; display: flex; align-items: center; justify-content: center; font-size: 24px; color: #fff; box-shadow: 0 4px 24px rgba(37,211,102,0.5); text-decoration: none; transition: transform 0.2s; }
        .wa-btn:hover { transform: scale(1.1); }

        /* drawer dark */
        .ant-drawer-content { background: #0A0A0A !important; }
        .ant-drawer-header { background: #0A0A0A !important; border-bottom: 1px solid rgba(255,255,255,0.08) !important; }
        .ant-drawer-title { color: #F5F5F7 !important; }
        .ant-drawer-close { color: rgba(255,255,255,0.5) !important; }

        @media (max-width: 768px) {
          .hero-title { font-size: 36px !important; }
          .section-pad { padding: 60px 20px !important; }
        }
      `}</style>

            <Layout style={{ background: T.bg0, minHeight: '100vh' }}>
                {/* ══ NAVBAR ═══════════════════════════════════ */}
                <Affix offsetTop={0}>
                    <div
                        style={{
                            background: scrolled
                                ? 'rgba(0,0,0,0.85)'
                                : 'transparent',
                            backdropFilter: scrolled
                                ? 'blur(20px) saturate(180%)'
                                : 'none',
                            borderBottom: scrolled
                                ? '1px solid rgba(255,255,255,0.06)'
                                : 'none',
                            transition: 'all 0.35s ease',
                            padding: isMobile ? '0 20px' : '0 40px',
                            height: 64,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            position: 'relative',
                            zIndex: 50,
                        }}
                    >
                        {/* Logo */}
                        <Space
                            align="center"
                            size={10}
                            style={{ cursor: 'pointer' }}
                            onClick={() =>
                                window.scrollTo({ top: 0, behavior: 'smooth' })
                            }
                        >
                            <div
                                style={{
                                    width: 34,
                                    height: 34,
                                    borderRadius: '50%',
                                    background:
                                        'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 14,
                                }}
                            >
                                👁️
                            </div>
                            <div>
                                <div
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: isMobile ? 14 : 17,
                                        fontWeight: 700,
                                        color: T.white,
                                        letterSpacing: '-0.02em',
                                        lineHeight: 1.2,
                                    }}
                                >
                                    ClearVision
                                </div>
                                {!isMobile && (
                                    <div
                                        style={{
                                            fontSize: 10,
                                            color: T.gray3,
                                            letterSpacing: '0.05em',
                                        }}
                                    >
                                        Eye Care · Patna
                                    </div>
                                )}
                            </div>
                        </Space>

                        {/* Desktop nav */}
                        {!isMobile && (
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 4,
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: 100,
                                    padding: '4px 6px',
                                }}
                            >
                                {navItems.map((item) => (
                                    <span
                                        key={item.key}
                                        className="nav-link"
                                        onClick={() => scrollTo(item.key)}
                                    >
                                        {item.label}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* CTA */}
                        <Space size={8}>
                            {!isMobile && (
                                <Button
                                    ghost
                                    style={{
                                        borderColor: 'rgba(255,255,255,0.2)',
                                        color: T.white,
                                        borderRadius: 100,
                                        height: 36,
                                        fontWeight: 600,
                                        fontSize: 13,
                                    }}
                                    onClick={() => scrollTo('booking')}
                                >
                                    Book Eye Test
                                </Button>
                            )}
                            <Button
                                style={{
                                    background:
                                        'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                    border: 'none',
                                    borderRadius: 100,
                                    color: '#000',
                                    fontWeight: 700,
                                    height: 36,
                                    fontSize: 13,
                                    paddingInline: isMobile ? 16 : 20,
                                }}
                                onClick={() => scrollTo('booking')}
                            >
                                {isMobile ? 'Book' : 'Free Consult →'}
                            </Button>
                            {isMobile && (
                                <Button
                                    type="text"
                                    icon={
                                        <MenuOutlined
                                            style={{
                                                color: T.white,
                                                fontSize: 18,
                                            }}
                                        />
                                    }
                                    onClick={() => setDrawerOpen(true)}
                                    style={{ color: T.white }}
                                />
                            )}
                        </Space>
                    </div>
                </Affix>

                {/* Mobile Drawer */}
                <Drawer
                    placement="right"
                    onClose={() => setDrawerOpen(false)}
                    open={drawerOpen}
                    width={280}
                    title={
                        <Space>
                            <div
                                style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: '50%',
                                    background:
                                        'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 12,
                                }}
                            >
                                👁️
                            </div>
                            <span style={{ color: T.white, fontWeight: 700 }}>
                                ClearVision
                            </span>
                        </Space>
                    }
                >
                    <div style={{ padding: '8px 0' }}>
                        {navItems.map((item) => (
                            <div
                                key={item.key}
                                onClick={() => scrollTo(item.key)}
                                style={{
                                    padding: '14px 20px',
                                    fontSize: 15,
                                    fontWeight: 500,
                                    color: 'rgba(255,255,255,0.75)',
                                    borderBottom:
                                        '1px solid rgba(255,255,255,0.06)',
                                    cursor: 'pointer',
                                    transition: 'color 0.2s',
                                }}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.color = T.cyan)
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.color =
                                        'rgba(255,255,255,0.75)')
                                }
                            >
                                {item.label}
                            </div>
                        ))}
                        <div style={{ padding: '20px 20px 0' }}>
                            <Button
                                block
                                size="large"
                                style={{
                                    background:
                                        'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                    border: 'none',
                                    borderRadius: 12,
                                    color: '#000',
                                    fontWeight: 700,
                                    height: 48,
                                }}
                                onClick={() => scrollTo('booking')}
                            >
                                👁️ Book Eye Test
                            </Button>
                        </div>
                    </div>
                </Drawer>

                <Content>
                    {/* ══ HERO ══════════════════════════════════ */}
                    <section
                        style={{
                            minHeight: '100vh',
                            background: T.bg0,
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        {/* ambient bg orbs */}
                        <div
                            style={{
                                position: 'absolute',
                                top: '15%',
                                left: '10%',
                                width: 600,
                                height: 600,
                                borderRadius: '50%',
                                background:
                                    'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 65%)',
                                pointerEvents: 'none',
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                bottom: '10%',
                                right: '5%',
                                width: 500,
                                height: 500,
                                borderRadius: '50%',
                                background:
                                    'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 65%)',
                                pointerEvents: 'none',
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%,-50%)',
                                width: 800,
                                height: 800,
                                borderRadius: '50%',
                                background:
                                    'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 60%)',
                                pointerEvents: 'none',
                            }}
                        />

                        <div
                            style={{
                                width: '100%',
                                padding: isMobile
                                    ? '100px 20px 60px'
                                    : '0 40px',
                                position: 'relative',
                                zIndex: 2,
                            }}
                        >
                            <Row gutter={[40, 48]} align="middle">
                                <Col xs={24} lg={12}>
                                    <div
                                        style={{
                                            animation:
                                                'fadeUp 0.8s ease forwards',
                                        }}
                                    >
                                        {/* eyebrow */}
                                        <div
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 8,
                                                background: T.cyanDim,
                                                border: `1px solid ${T.cyan}30`,
                                                borderRadius: 100,
                                                padding: '6px 16px',
                                                marginBottom: 28,
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: 6,
                                                    height: 6,
                                                    borderRadius: '50%',
                                                    background: T.cyan,
                                                    animation:
                                                        'glow 2s infinite',
                                                }}
                                            />
                                            <span
                                                style={{
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    color: T.cyan,
                                                    letterSpacing: '0.12em',
                                                    textTransform: 'uppercase',
                                                }}
                                            >
                                                Advanced Ophthalmology · Patna
                                            </span>
                                        </div>

                                        <Title
                                            className="hero-title"
                                            style={{
                                                fontFamily:
                                                    "'Outfit', sans-serif",
                                                fontSize: isMobile
                                                    ? 40
                                                    : isTablet
                                                      ? 52
                                                      : 68,
                                                fontWeight: 800,
                                                lineHeight: 1.05,
                                                color: T.white,
                                                letterSpacing: '-0.03em',
                                                marginBottom: 24,
                                            }}
                                        >
                                            See The World
                                            <br />
                                            <span
                                                style={{
                                                    background:
                                                        'linear-gradient(135deg, #06B6D4 30%, #3B82F6 70%)',
                                                    WebkitBackgroundClip:
                                                        'text',
                                                    WebkitTextFillColor:
                                                        'transparent',
                                                    backgroundClip: 'text',
                                                }}
                                            >
                                                Without Limits
                                            </span>
                                        </Title>

                                        <Paragraph
                                            style={{
                                                fontSize: isMobile ? 15 : 17,
                                                color: T.gray2,
                                                lineHeight: 1.8,
                                                maxWidth: 480,
                                                marginBottom: 36,
                                            }}
                                        >
                                            Expert eye care by Dr. Neha Gupta,
                                            MS Ophthalmology AIIMS. LASIK,
                                            Cataract, Retina —
                                            international-standard precision,
                                            right here in Bihar.
                                        </Paragraph>

                                        <Space
                                            wrap
                                            size={12}
                                            style={{ marginBottom: 56 }}
                                        >
                                            <Button
                                                size="large"
                                                icon={<CalendarOutlined />}
                                                style={{
                                                    background:
                                                        'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                                    border: 'none',
                                                    borderRadius: 100,
                                                    color: '#000',
                                                    fontWeight: 700,
                                                    height: 52,
                                                    paddingInline: 32,
                                                    fontSize: 15,
                                                }}
                                                onClick={() =>
                                                    scrollTo('booking')
                                                }
                                            >
                                                Book Eye Test
                                            </Button>
                                            <Button
                                                size="large"
                                                ghost
                                                style={{
                                                    borderRadius: 100,
                                                    height: 52,
                                                    borderColor:
                                                        'rgba(255,255,255,0.2)',
                                                    color: T.white,
                                                    fontWeight: 600,
                                                    paddingInline: 28,
                                                }}
                                                onClick={() =>
                                                    scrollTo('lasik')
                                                }
                                            >
                                                Learn About LASIK →
                                            </Button>
                                        </Space>

                                        {/* stats row */}
                                        <div
                                            style={{
                                                display: 'flex',
                                                gap: isMobile ? 24 : 40,
                                                flexWrap: 'wrap',
                                                paddingTop: 32,
                                                borderTop:
                                                    '1px solid rgba(255,255,255,0.08)',
                                            }}
                                        >
                                            {[
                                                ['7,000+', 'Eyes Treated'],
                                                ['500+', 'LASIK Done'],
                                                ['99.2%', 'Success Rate'],
                                                ['4.9★', 'Rating'],
                                            ].map(([n, l]) => (
                                                <div key={l}>
                                                    <div
                                                        style={{
                                                            fontFamily:
                                                                "'Outfit', sans-serif",
                                                            fontSize: isMobile
                                                                ? 22
                                                                : 28,
                                                            fontWeight: 800,
                                                            color: T.white,
                                                            lineHeight: 1,
                                                        }}
                                                    >
                                                        {n}
                                                    </div>
                                                    <div
                                                        style={{
                                                            fontSize: 12,
                                                            color: T.gray3,
                                                            marginTop: 4,
                                                            fontWeight: 500,
                                                        }}
                                                    >
                                                        {l}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Col>

                                {/* Eye Orb */}
                                {!isMobile && (
                                    <Col xs={0} lg={12}>
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                position: 'relative',
                                                height: 520,
                                            }}
                                        >
                                            {/* outer rings */}
                                            <div
                                                className="ring1"
                                                style={{
                                                    position: 'absolute',
                                                    width: 460,
                                                    height: 460,
                                                    borderRadius: '50%',
                                                    border: '1px solid rgba(6,182,212,0.1)',
                                                }}
                                            />
                                            <div
                                                className="ring2"
                                                style={{
                                                    position: 'absolute',
                                                    width: 380,
                                                    height: 380,
                                                    borderRadius: '50%',
                                                    border: '1px dashed rgba(59,130,246,0.1)',
                                                }}
                                            />

                                            {/* main orb */}
                                            <div
                                                className="float-anim"
                                                style={{
                                                    width: 280,
                                                    height: 280,
                                                    borderRadius: '50%',
                                                    background:
                                                        'radial-gradient(circle at 38% 38%, rgba(6,182,212,0.25), rgba(59,130,246,0.15), rgba(0,0,0,0) 70%)',
                                                    border: '1.5px solid rgba(6,182,212,0.25)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '7rem',
                                                    boxShadow:
                                                        '0 0 80px rgba(6,182,212,0.12), 0 0 160px rgba(59,130,246,0.08)',
                                                }}
                                            >
                                                👁️
                                            </div>

                                            {/* floating chips */}
                                            {[
                                                {
                                                    label: 'LASIK Success',
                                                    val: '99.2%',
                                                    top: '8%',
                                                    left: '5%',
                                                    delay: '0s',
                                                },
                                                {
                                                    label: 'Next slot',
                                                    val: 'Today',
                                                    top: '8%',
                                                    right: '0%',
                                                    delay: '0.5s',
                                                },
                                                {
                                                    label: 'Starting at',
                                                    val: '₹30K',
                                                    bottom: '18%',
                                                    left: '0%',
                                                    delay: '1s',
                                                },
                                                {
                                                    label: 'Pain Free',
                                                    val: '100%',
                                                    bottom: '18%',
                                                    right: '0%',
                                                    delay: '1.5s',
                                                },
                                            ].map(
                                                ({
                                                    label,
                                                    val,
                                                    top,
                                                    right,
                                                    bottom,
                                                    left,
                                                    delay,
                                                }) => (
                                                    <div
                                                        key={label}
                                                        style={{
                                                            position:
                                                                'absolute',
                                                            top,
                                                            right,
                                                            bottom,
                                                            left,
                                                            animation: `floatY 4s ease-in-out ${delay} infinite`,
                                                            background:
                                                                'rgba(255,255,255,0.05)',
                                                            backdropFilter:
                                                                'blur(16px)',
                                                            border: '1px solid rgba(255,255,255,0.1)',
                                                            borderRadius: 16,
                                                            padding:
                                                                '12px 18px',
                                                            minWidth: 110,
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                fontSize: 10,
                                                                color: T.gray3,
                                                                marginBottom: 4,
                                                            }}
                                                        >
                                                            {label}
                                                        </div>
                                                        <div
                                                            style={{
                                                                fontFamily:
                                                                    "'Outfit', sans-serif",
                                                                fontSize: 20,
                                                                fontWeight: 800,
                                                                color: T.white,
                                                            }}
                                                        >
                                                            {val}
                                                        </div>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </Col>
                                )}
                            </Row>
                        </div>
                    </section>

                    {/* ══ SERVICES ════════════════════════════════ */}
                    <section
                        id="services"
                        className="section-pad"
                        style={{
                            padding: isMobile ? '60px 20px' : '100px 40px',
                            background: T.bg1,
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 64 }}>
                            <span className="sec-label">Treatments</span>
                            <Title
                                level={2}
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: isMobile ? 30 : 48,
                                    fontWeight: 800,
                                    color: T.white,
                                    letterSpacing: '-0.03em',
                                    margin: 0,
                                }}
                            >
                                Complete Eye Care
                                <br />
                                <span
                                    style={{ color: T.gray2, fontWeight: 300 }}
                                >
                                    Under One Roof
                                </span>
                            </Title>
                        </div>

                        <Row gutter={[16, 16]}>
                            {services.map((svc, i) => (
                                <Col key={i} xs={24} sm={12} lg={8}>
                                    <Card
                                        className="glass glass-hover"
                                        styles={{ body: { padding: 28 } }}
                                        style={{
                                            borderRadius: 20,
                                            height: '100%',
                                            cursor: 'default',
                                        }}
                                    >
                                        <div
                                            className="svc-icon"
                                            style={{
                                                background:
                                                    'rgba(6,182,212,0.1)',
                                                color: T.cyan,
                                                border: '1px solid rgba(6,182,212,0.2)',
                                            }}
                                        >
                                            {svc.icon}
                                        </div>
                                        <Title
                                            level={4}
                                            style={{
                                                fontFamily:
                                                    "'Outfit', sans-serif",
                                                color: T.white,
                                                fontWeight: 700,
                                                marginBottom: 8,
                                                fontSize: 18,
                                            }}
                                        >
                                            {svc.name}
                                        </Title>
                                        <Paragraph
                                            style={{
                                                fontSize: 14,
                                                color: T.gray2,
                                                lineHeight: 1.75,
                                                marginBottom: 20,
                                            }}
                                        >
                                            {svc.desc}
                                        </Paragraph>
                                        <div
                                            style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 6,
                                                background: T.cyanDim,
                                                border: `1px solid ${T.cyan}20`,
                                                borderRadius: 100,
                                                padding: '4px 14px',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    fontSize: 12,
                                                    fontWeight: 700,
                                                    color: T.cyan,
                                                }}
                                            >
                                                {svc.price}
                                            </span>
                                        </div>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </section>

                    {/* ══ LASIK ═══════════════════════════════════ */}
                    <section
                        id="lasik"
                        className="section-pad"
                        style={{
                            padding: isMobile ? '60px 20px' : '100px 40px',
                            background: T.bg0,
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                top: '50%',
                                right: '-10%',
                                transform: 'translateY(-50%)',
                                width: 500,
                                height: 500,
                                borderRadius: '50%',
                                background:
                                    'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)',
                                pointerEvents: 'none',
                            }}
                        />

                        <Row
                            gutter={[60, 48]}
                            style={{ position: 'relative', zIndex: 1 }}
                        >
                            <Col xs={24} lg={12}>
                                <span className="sec-label">LASIK Surgery</span>
                                <Title
                                    level={2}
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: isMobile ? 30 : 46,
                                        fontWeight: 800,
                                        color: T.white,
                                        letterSpacing: '-0.03em',
                                        margin: '0 0 20px',
                                        lineHeight: 1.1,
                                    }}
                                >
                                    Goodbye Glasses.
                                    <br />
                                    <span
                                        style={{
                                            background:
                                                'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                        }}
                                    >
                                        Hello Clarity.
                                    </span>
                                </Title>
                                <Paragraph
                                    style={{
                                        fontSize: 16,
                                        color: T.gray2,
                                        lineHeight: 1.85,
                                        marginBottom: 40,
                                        maxWidth: 460,
                                    }}
                                >
                                    Bladeless Femto-LASIK with Zeiss laser. 15
                                    minutes. Painless. Walk out and wake up
                                    seeing the world clearly — no glasses, no
                                    contacts, ever again.
                                </Paragraph>

                                <div>
                                    {lasikSteps.map((st, i) => (
                                        <div key={i} className="lasik-step">
                                            <div className="step-num">
                                                {st.n}
                                            </div>
                                            <div>
                                                <Text
                                                    strong
                                                    style={{
                                                        fontSize: 16,
                                                        color: T.white,
                                                        display: 'block',
                                                        marginBottom: 6,
                                                        fontFamily:
                                                            "'Outfit', sans-serif",
                                                    }}
                                                >
                                                    {st.title}
                                                </Text>
                                                <Text
                                                    style={{
                                                        fontSize: 14,
                                                        color: T.gray2,
                                                        lineHeight: 1.7,
                                                    }}
                                                >
                                                    {st.desc}
                                                </Text>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Col>

                            <Col xs={24} lg={12}>
                                {/* Eligibility card */}
                                <Card
                                    className="glass"
                                    style={{
                                        borderRadius: 24,
                                        marginBottom: 16,
                                    }}
                                    styles={{ body: { padding: 28 } }}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 10,
                                            marginBottom: 20,
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: 10,
                                                background: T.cyanDim,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <CheckCircleFilled
                                                style={{
                                                    color: T.cyan,
                                                    fontSize: 16,
                                                }}
                                            />
                                        </div>
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                fontWeight: 800,
                                                color: T.cyan,
                                                letterSpacing: '0.12em',
                                                textTransform: 'uppercase',
                                            }}
                                        >
                                            LASIK Eligibility
                                        </Text>
                                    </div>
                                    {eligibility.map((item, i) => (
                                        <div key={i} className="elig-row">
                                            <div
                                                className={
                                                    item.ok
                                                        ? 'elig-yes'
                                                        : 'elig-no'
                                                }
                                            >
                                                {item.ok ? '✓' : '✗'}
                                            </div>
                                            {item.text}
                                        </div>
                                    ))}
                                </Card>

                                {/* Pricing card */}
                                <Card
                                    style={{
                                        borderRadius: 24,
                                        background:
                                            'linear-gradient(135deg, rgba(6,182,212,0.12), rgba(59,130,246,0.12))',
                                        border: '1px solid rgba(6,182,212,0.25)',
                                    }}
                                    styles={{ body: { padding: 28 } }}
                                >
                                    <Row
                                        align="middle"
                                        justify="space-between"
                                        wrap
                                        gutter={[16, 16]}
                                    >
                                        <Col>
                                            <Text
                                                style={{
                                                    fontSize: 11,
                                                    color: T.gray3,
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.1em',
                                                    display: 'block',
                                                    marginBottom: 6,
                                                }}
                                            >
                                                LASIK Starts At
                                            </Text>
                                            <div
                                                style={{
                                                    fontFamily:
                                                        "'Outfit', sans-serif",
                                                    fontSize: 40,
                                                    fontWeight: 800,
                                                    color: T.white,
                                                    lineHeight: 1,
                                                }}
                                            >
                                                ₹30,000
                                            </div>
                                            <Text
                                                style={{
                                                    fontSize: 13,
                                                    color: T.cyan,
                                                    marginTop: 6,
                                                    display: 'block',
                                                }}
                                            >
                                                Per eye · EMI available · Zero
                                                cost EMI
                                            </Text>
                                        </Col>
                                        <Col>
                                            <Button
                                                size="large"
                                                style={{
                                                    background:
                                                        'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                                    border: 'none',
                                                    borderRadius: 100,
                                                    color: '#000',
                                                    fontWeight: 700,
                                                    height: 48,
                                                    paddingInline: 24,
                                                }}
                                                onClick={() =>
                                                    scrollTo('booking')
                                                }
                                            >
                                                Book Screening
                                            </Button>
                                        </Col>
                                    </Row>
                                </Card>
                            </Col>
                        </Row>
                    </section>

                    {/* ══ BOOKING ═════════════════════════════════ */}
                    <section
                        id="booking"
                        className="section-pad"
                        style={{
                            padding: isMobile ? '60px 20px' : '100px 40px',
                            background: T.bg1,
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 64 }}>
                            <span className="sec-label">Book Your Visit</span>
                            <Title
                                level={2}
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: isMobile ? 30 : 46,
                                    fontWeight: 800,
                                    color: T.white,
                                    letterSpacing: '-0.03em',
                                    margin: 0,
                                }}
                            >
                                Schedule an Eye Test
                            </Title>
                            <Paragraph
                                style={{
                                    fontSize: 16,
                                    color: T.gray2,
                                    marginTop: 16,
                                    maxWidth: 480,
                                    margin: '16px auto 0',
                                }}
                            >
                                Choose your test type and preferred time.
                                Confirmed within 30 minutes.
                            </Paragraph>
                        </div>

                        <Row gutter={[40, 40]}>
                            {/* Left — test types + timings */}
                            <Col xs={24} lg={10}>
                                <Text
                                    style={{
                                        fontSize: 12,
                                        fontWeight: 700,
                                        color: T.gray3,
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                        display: 'block',
                                        marginBottom: 16,
                                    }}
                                >
                                    Select Test Type
                                </Text>
                                <Row
                                    gutter={[12, 12]}
                                    style={{ marginBottom: 32 }}
                                >
                                    {[
                                        {
                                            icon: '👁️',
                                            name: 'Basic Vision Test',
                                            price: '₹150',
                                        },
                                        {
                                            icon: '💻',
                                            name: 'Digital Eye Strain',
                                            price: '₹250',
                                        },
                                        {
                                            icon: '🩸',
                                            name: 'Diabetic Eye Check',
                                            price: '₹800',
                                        },
                                        {
                                            icon: '🧒',
                                            name: 'Child Vision Screen',
                                            price: '₹200',
                                        },
                                    ].map((t, i) => (
                                        <Col key={i} xs={12}>
                                            <Card
                                                className={`test-card ${selTest === i ? 'selected' : ''}`}
                                                styles={{
                                                    body: {
                                                        padding: '16px 14px',
                                                    },
                                                }}
                                                onClick={() => {
                                                    setSelTest(i);
                                                    form.setFieldValue(
                                                        'testType',
                                                        t.name
                                                    );
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        fontSize: 24,
                                                        marginBottom: 8,
                                                    }}
                                                >
                                                    {t.icon}
                                                </div>
                                                <Text
                                                    strong
                                                    style={{
                                                        fontSize: 13,
                                                        color: T.white,
                                                        display: 'block',
                                                        marginBottom: 2,
                                                    }}
                                                >
                                                    {t.name}
                                                </Text>
                                                <Text
                                                    style={{
                                                        fontSize: 12,
                                                        fontWeight: 700,
                                                        color: T.cyan,
                                                    }}
                                                >
                                                    {t.price}
                                                </Text>
                                            </Card>
                                        </Col>
                                    ))}
                                </Row>

                                {/* Timings */}
                                <Card
                                    className="glass"
                                    style={{ borderRadius: 20 }}
                                    styles={{ body: { padding: 24 } }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 800,
                                            color: T.cyan,
                                            letterSpacing: '0.12em',
                                            textTransform: 'uppercase',
                                            display: 'block',
                                            marginBottom: 16,
                                        }}
                                    >
                                        Clinic Timings
                                    </Text>
                                    {[
                                        ['Mon – Sat', '9 AM – 7 PM'],
                                        ['Sunday', '10 AM – 2 PM'],
                                        ['Emergency', '24/7 Available'],
                                    ].map(([d, t], i) => (
                                        <div
                                            key={i}
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                padding: '10px 0',
                                                borderBottom:
                                                    i < 2
                                                        ? '1px solid rgba(255,255,255,0.06)'
                                                        : 'none',
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    fontSize: 14,
                                                    color: T.gray2,
                                                    fontWeight: 500,
                                                }}
                                            >
                                                {d}
                                            </Text>
                                            <Text
                                                strong
                                                style={{
                                                    fontSize: 14,
                                                    color:
                                                        i === 2
                                                            ? T.green
                                                            : T.white,
                                                }}
                                            >
                                                {t}
                                            </Text>
                                        </div>
                                    ))}
                                </Card>
                            </Col>

                            {/* Right — form */}
                            <Col xs={24} lg={14}>
                                <Card
                                    className="glass"
                                    style={{ borderRadius: 24 }}
                                    styles={{
                                        body: { padding: isMobile ? 24 : 36 },
                                    }}
                                >
                                    <Title
                                        level={4}
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            color: T.white,
                                            fontWeight: 700,
                                            marginBottom: 28,
                                            fontSize: 20,
                                        }}
                                    >
                                        Appointment Details
                                    </Title>

                                    {submitted ? (
                                        <div
                                            style={{
                                                textAlign: 'center',
                                                padding: '40px 0',
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: 64,
                                                    height: 64,
                                                    borderRadius: '50%',
                                                    background:
                                                        'rgba(16,185,129,0.15)',
                                                    border: '1px solid rgba(16,185,129,0.3)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    margin: '0 auto 20px',
                                                }}
                                            >
                                                <CheckCircleFilled
                                                    style={{
                                                        fontSize: 28,
                                                        color: T.green,
                                                    }}
                                                />
                                            </div>
                                            <Title
                                                level={4}
                                                style={{
                                                    color: T.white,
                                                    marginBottom: 8,
                                                }}
                                            >
                                                Appointment Confirmed!
                                            </Title>
                                            <Text
                                                style={{
                                                    fontSize: 15,
                                                    color: T.gray2,
                                                }}
                                            >
                                                We'll call you within 30 minutes
                                                to confirm your slot.
                                            </Text>
                                        </div>
                                    ) : (
                                        <Form
                                            form={form}
                                            layout="vertical"
                                            onFinish={handleSubmit}
                                            size="large"
                                        >
                                            <Row gutter={16}>
                                                <Col xs={24} sm={12}>
                                                    <Form.Item
                                                        name="name"
                                                        label="Full Name"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    'Required',
                                                            },
                                                        ]}
                                                    >
                                                        <Input placeholder="Your name" />
                                                    </Form.Item>
                                                </Col>
                                                <Col xs={24} sm={12}>
                                                    <Form.Item
                                                        name="phone"
                                                        label="Phone Number"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    'Required',
                                                            },
                                                        ]}
                                                    >
                                                        <Input placeholder="+91 XXXXX XXXXX" />
                                                    </Form.Item>
                                                </Col>
                                            </Row>

                                            <Form.Item
                                                name="testType"
                                                label="Test Type"
                                                rules={[
                                                    {
                                                        required: true,
                                                        message:
                                                            'Please select',
                                                    },
                                                ]}
                                            >
                                                <Select placeholder="Select test type">
                                                    {[
                                                        'Basic Vision Test',
                                                        'Digital Eye Strain',
                                                        'Diabetic Eye Check',
                                                        'Child Vision Screen',
                                                        'LASIK Screening',
                                                        'Cataract Consultation',
                                                        'Retina Check-up',
                                                        'General Eye Check-up',
                                                    ].map((t) => (
                                                        <Option
                                                            key={t}
                                                            value={t}
                                                        >
                                                            {t}
                                                        </Option>
                                                    ))}
                                                </Select>
                                            </Form.Item>

                                            <Row gutter={16}>
                                                <Col xs={24} sm={12}>
                                                    <Form.Item
                                                        name="date"
                                                        label="Preferred Date"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    'Required',
                                                            },
                                                        ]}
                                                    >
                                                        <DatePicker
                                                            style={{
                                                                width: '100%',
                                                            }}
                                                            placeholder="Select date"
                                                        />
                                                    </Form.Item>
                                                </Col>
                                                <Col xs={24} sm={12}>
                                                    <Form.Item
                                                        name="time"
                                                        label="Time Slot"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    'Required',
                                                            },
                                                        ]}
                                                    >
                                                        <Select placeholder="Select slot">
                                                            {testSlots.map(
                                                                (t) => (
                                                                    <Option
                                                                        key={t}
                                                                        value={
                                                                            t
                                                                        }
                                                                    >
                                                                        {t}
                                                                    </Option>
                                                                )
                                                            )}
                                                        </Select>
                                                    </Form.Item>
                                                </Col>
                                            </Row>

                                            <Form.Item
                                                name="concern"
                                                label="Concern (Optional)"
                                            >
                                                <Input.TextArea
                                                    rows={3}
                                                    placeholder="Blurry vision, eye pain, LASIK inquiry..."
                                                />
                                            </Form.Item>

                                            <Button
                                                htmlType="submit"
                                                block
                                                size="large"
                                                style={{
                                                    background:
                                                        'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                                    border: 'none',
                                                    height: 54,
                                                    borderRadius: 14,
                                                    color: '#000',
                                                    fontWeight: 800,
                                                    fontSize: 15,
                                                }}
                                            >
                                                Confirm Appointment →
                                            </Button>
                                        </Form>
                                    )}
                                </Card>
                            </Col>
                        </Row>
                    </section>

                    {/* ══ DOCTOR ══════════════════════════════════ */}
                    <section
                        id="doctor"
                        className="section-pad"
                        style={{
                            padding: isMobile ? '60px 20px' : '100px 40px',
                            background: T.bg0,
                        }}
                    >
                        <Row gutter={[60, 48]} align="middle">
                            <Col xs={24} lg={10}>
                                <div style={{ position: 'relative' }}>
                                    <div
                                        style={{
                                            width: '100%',
                                            aspectRatio: '4/5',
                                            borderRadius: 28,
                                            background:
                                                'linear-gradient(145deg, rgba(6,182,212,0.1), rgba(59,130,246,0.08))',
                                            border: '1px solid rgba(6,182,212,0.15)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: isMobile
                                                ? '7rem'
                                                : '10rem',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        👩‍⚕️
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            bottom: 24,
                                            right: isMobile ? 8 : -20,
                                            background:
                                                'rgba(255,255,255,0.05)',
                                            backdropFilter: 'blur(20px)',
                                            border: '1px solid rgba(255,255,255,0.12)',
                                            borderRadius: 20,
                                            padding: '16px 20px',
                                        }}
                                    >
                                        <div
                                            style={{
                                                fontFamily:
                                                    "'Outfit', sans-serif",
                                                fontSize: 32,
                                                fontWeight: 800,
                                                color: T.white,
                                                lineHeight: 1,
                                            }}
                                        >
                                            10+
                                        </div>
                                        <div
                                            style={{
                                                fontSize: 11,
                                                color: T.gray3,
                                                fontWeight: 600,
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.06em',
                                                marginTop: 4,
                                            }}
                                        >
                                            Years in Ophthalmology
                                        </div>
                                    </div>
                                </div>
                            </Col>

                            <Col
                                xs={24}
                                lg={14}
                                style={{ paddingTop: isMobile ? 32 : 0 }}
                            >
                                <span className="sec-label">Your Doctor</span>
                                <Title
                                    level={2}
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: isMobile ? 32 : 48,
                                        fontWeight: 800,
                                        color: T.white,
                                        letterSpacing: '-0.03em',
                                        margin: '0 0 8px',
                                        lineHeight: 1.1,
                                    }}
                                >
                                    Dr. Neha Gupta
                                </Title>
                                <Text
                                    style={{
                                        fontSize: 13,
                                        color: T.cyan,
                                        fontWeight: 700,
                                        letterSpacing: '0.08em',
                                        textTransform: 'uppercase',
                                        display: 'block',
                                        marginBottom: 24,
                                    }}
                                >
                                    MS Ophthalmology · AIIMS Delhi · LASIK
                                    Specialist
                                </Text>

                                <Paragraph
                                    style={{
                                        fontSize: 15,
                                        color: T.gray2,
                                        lineHeight: 1.85,
                                        marginBottom: 32,
                                    }}
                                >
                                    Fellowship-trained ophthalmologist
                                    specialising in refractive surgery,
                                    cataract, and medical retina. Advanced
                                    training from AIIMS Delhi and Singapore
                                    National Eye Centre — bringing
                                    international-grade eye care to Bihar.
                                </Paragraph>

                                {/* credentials */}
                                <div style={{ marginBottom: 32 }}>
                                    {[
                                        'MBBS — Patna Medical College & Hospital',
                                        'MS Ophthalmology — AIIMS, New Delhi',
                                        'Fellowship — Refractive Surgery, SNEC Singapore',
                                        '500+ LASIK surgeries performed',
                                        'Member — All India Ophthalmological Society',
                                    ].map((c, i, arr) => (
                                        <div
                                            key={i}
                                            className="cred-row"
                                            style={{
                                                borderBottom:
                                                    i < arr.length - 1
                                                        ? '1px solid rgba(255,255,255,0.06)'
                                                        : 'none',
                                            }}
                                        >
                                            <CheckCircleFilled
                                                style={{
                                                    color: T.cyan,
                                                    fontSize: 14,
                                                    flexShrink: 0,
                                                }}
                                            />
                                            {c}
                                        </div>
                                    ))}
                                </div>

                                {/* equipment */}
                                <Card
                                    className="glass"
                                    style={{
                                        borderRadius: 18,
                                        marginBottom: 28,
                                    }}
                                    styles={{ body: { padding: 20 } }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 800,
                                            color: T.cyan,
                                            letterSpacing: '0.12em',
                                            textTransform: 'uppercase',
                                            display: 'block',
                                            marginBottom: 14,
                                        }}
                                    >
                                        🔬 Equipment at ClearVision
                                    </Text>
                                    <Row gutter={[8, 8]}>
                                        {equipment.map((eq, i) => (
                                            <Col key={i} xs={12} sm={8}>
                                                <Space size={6}>
                                                    <div
                                                        style={{
                                                            width: 6,
                                                            height: 6,
                                                            borderRadius: '50%',
                                                            background: T.cyan,
                                                            flexShrink: 0,
                                                        }}
                                                    />
                                                    <Text
                                                        style={{
                                                            fontSize: 13,
                                                            color: T.gray2,
                                                            fontWeight: 500,
                                                        }}
                                                    >
                                                        {eq}
                                                    </Text>
                                                </Space>
                                            </Col>
                                        ))}
                                    </Row>
                                </Card>

                                <Button
                                    size="large"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                        border: 'none',
                                        borderRadius: 100,
                                        color: '#000',
                                        fontWeight: 700,
                                        height: 52,
                                        paddingInline: 32,
                                    }}
                                    onClick={() => scrollTo('booking')}
                                >
                                    Book with Dr. Neha →
                                </Button>
                            </Col>
                        </Row>
                    </section>

                    {/* ══ TESTIMONIALS ════════════════════════════ */}
                    <section
                        id="reviews"
                        className="section-pad"
                        style={{
                            padding: isMobile ? '60px 20px' : '100px 40px',
                            background: T.bg1,
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 64 }}>
                            <span className="sec-label">Patient Stories</span>
                            <Title
                                level={2}
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: isMobile ? 30 : 46,
                                    fontWeight: 800,
                                    color: T.white,
                                    letterSpacing: '-0.03em',
                                    margin: 0,
                                }}
                            >
                                Real People.
                                <br />
                                <span
                                    style={{ color: T.gray2, fontWeight: 300 }}
                                >
                                    Real Results.
                                </span>
                            </Title>
                        </div>

                        <Row gutter={[16, 16]}>
                            {testimonials.map((t, i) => (
                                <Col key={i} xs={24} md={8}>
                                    <Card
                                        className="testi-card"
                                        style={{ height: '100%' }}
                                        styles={{ body: { padding: 28 } }}
                                    >
                                        <Rate
                                            disabled
                                            defaultValue={t.stars}
                                            style={{
                                                fontSize: 12,
                                                color: T.gold,
                                                marginBottom: 20,
                                            }}
                                        />
                                        <Paragraph
                                            style={{
                                                fontSize: 15,
                                                color: T.gray1,
                                                lineHeight: 1.8,
                                                fontStyle: 'italic',
                                                marginBottom: 28,
                                            }}
                                        >
                                            "{t.quote}"
                                        </Paragraph>
                                        <Divider
                                            style={{
                                                borderColor:
                                                    'rgba(255,255,255,0.06)',
                                                margin: '0 0 20px',
                                            }}
                                        />
                                        <Space>
                                            <div
                                                style={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: '50%',
                                                    background:
                                                        'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontWeight: 800,
                                                    color: '#000',
                                                    fontSize: 16,
                                                }}
                                            >
                                                {t.name[0]}
                                            </div>
                                            <div>
                                                <Text
                                                    strong
                                                    style={{
                                                        color: T.white,
                                                        display: 'block',
                                                        fontSize: 14,
                                                    }}
                                                >
                                                    {t.name}
                                                </Text>
                                                <Text
                                                    style={{
                                                        color: T.gray3,
                                                        fontSize: 12,
                                                    }}
                                                >
                                                    {t.city}
                                                </Text>
                                            </div>
                                        </Space>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </section>

                    {/* ══ CONTACT ═════════════════════════════════ */}
                    <section
                        className="section-pad"
                        style={{
                            padding: isMobile ? '60px 20px' : '80px 40px',
                            background: T.bg0,
                        }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <span className="sec-label">Find Us</span>
                            <Title
                                level={2}
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: isMobile ? 28 : 40,
                                    fontWeight: 800,
                                    color: T.white,
                                    letterSpacing: '-0.03em',
                                    margin: 0,
                                }}
                            >
                                Visit ClearVision
                            </Title>
                        </div>
                        <Row gutter={[12, 12]}>
                            {[
                                {
                                    icon: '📍',
                                    label: 'Address',
                                    val: '45, Boring Road\nNear Gandhi Maidan\nPatna — 800001',
                                },
                                {
                                    icon: '📞',
                                    label: 'Phone',
                                    val: '+91 98765 00001\n+91 98765 00002',
                                },
                                {
                                    icon: '⏰',
                                    label: 'Timings',
                                    val: 'Mon–Sat: 9 AM–7 PM\nSunday: 10 AM–2 PM',
                                },
                                {
                                    icon: '💬',
                                    label: 'WhatsApp',
                                    val: 'Quick appointments\n+91 98765 00001',
                                },
                            ].map((item, i) => (
                                <Col key={i} xs={12} lg={6}>
                                    <Card
                                        className="contact-card glass"
                                        styles={{
                                            body: { padding: '24px 16px' },
                                        }}
                                    >
                                        <div
                                            style={{
                                                fontSize: 28,
                                                marginBottom: 14,
                                            }}
                                        >
                                            {item.icon}
                                        </div>
                                        <Text
                                            style={{
                                                fontSize: 10,
                                                fontWeight: 800,
                                                letterSpacing: '0.14em',
                                                textTransform: 'uppercase',
                                                color: T.cyan,
                                                display: 'block',
                                                marginBottom: 8,
                                            }}
                                        >
                                            {item.label}
                                        </Text>
                                        <Text
                                            style={{
                                                fontSize: 13,
                                                color: T.gray1,
                                                fontWeight: 500,
                                                whiteSpace: 'pre-line',
                                                lineHeight: 1.7,
                                            }}
                                        >
                                            {item.val}
                                        </Text>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </section>
                </Content>

                {/* ══ FOOTER ══════════════════════════════════ */}
                <Footer
                    style={{
                        background: T.bg0,
                        borderTop: '1px solid rgba(255,255,255,0.06)',
                        padding: isMobile ? '40px 20px' : '48px 40px',
                    }}
                >
                    <Row gutter={[32, 24]} align="middle">
                        <Col xs={24} md={12}>
                            <Space
                                align="center"
                                size={10}
                                style={{ marginBottom: 14 }}
                            >
                                <div
                                    style={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: '50%',
                                        background:
                                            'linear-gradient(135deg, #06B6D4, #3B82F6)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 13,
                                    }}
                                >
                                    👁️
                                </div>
                                <span
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: 18,
                                        fontWeight: 700,
                                        color: T.white,
                                    }}
                                >
                                    ClearVision Eye Care
                                </span>
                            </Space>
                            <Paragraph
                                style={{
                                    color: T.gray3,
                                    fontSize: 13,
                                    lineHeight: 1.8,
                                    margin: 0,
                                }}
                            >
                                Advanced Ophthalmology · Patna, Bihar
                                <br />
                                All treatments by qualified ophthalmologists.
                                <br />
                                Designed by Sonu Kumar · Web Developer
                            </Paragraph>
                        </Col>
                        <Col
                            xs={24}
                            md={12}
                            style={{ textAlign: isMobile ? 'left' : 'right' }}
                        >
                            <Space wrap size={20} style={{ marginBottom: 12 }}>
                                {navItems.map((item) => (
                                    <span
                                        key={item.key}
                                        onClick={() => scrollTo(item.key)}
                                        style={{
                                            fontSize: 14,
                                            color: T.gray3,
                                            cursor: 'pointer',
                                            fontWeight: 500,
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.target.style.color = T.white)
                                        }
                                        onMouseLeave={(e) =>
                                            (e.target.style.color = T.gray3)
                                        }
                                    >
                                        {item.label}
                                    </span>
                                ))}
                            </Space>
                            <div
                                style={{
                                    fontSize: 12,
                                    color: 'rgba(255,255,255,0.2)',
                                }}
                            >
                                © 2024 ClearVision Eye Care. All rights
                                reserved.
                            </div>
                        </Col>
                    </Row>
                </Footer>
            </Layout>

            {/* WhatsApp */}
            <a
                href="https://wa.me/919876500001"
                target="_blank"
                rel="noopener noreferrer"
                className="wa-btn"
            >
                <WhatsAppOutlined />
            </a>
        </ConfigProvider>
    );
}
