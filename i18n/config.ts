import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// In a real production build, these would be separate JSON files in public/locales
const resources = {
  en: {
    translation: {
      auth: {
        login: "Log In",
        signup: "Sign Up",
        email: "Email Address",
        password: "Password",
        name: "Display Name",
        submitLogin: "Start Journey",
        submitSignup: "Create Account",
        google: "Continue with Google",
        welcomeBack: "Welcome Back",
        startJourney: "Start Your Journey",
        subtitle: "One day at a time, together.",
        error: "Authentication failed. Please try again.",
        noAccount: "Don't have an account?",
        haveAccount: "Already have an account?"
      },
      dashboard: {
        welcome: "Hello, {{name}}",
        streak: "Current Streak",
        level: "Level {{level}}",
        checkIn: "Daily Check-In",
        history: "History",
        logout: "Log Out"
      },
      emotions: {
        happy: "Happy",
        sad: "Sad",
        angry: "Angry",
        anxious: "Anxious",
        lonely: "Lonely",
        grateful: "Grateful",
        hopeful: "Hopeful",
        struggling: "Struggling"
      }
    }
  },
  vi: {
    translation: {
      auth: {
        login: "Đăng Nhập",
        signup: "Đăng Ký",
        email: "Địa chỉ Email",
        password: "Mật khẩu",
        name: "Tên hiển thị",
        submitLogin: "Bắt đầu hành trình",
        submitSignup: "Tạo tài khoản",
        google: "Tiếp tục với Google",
        welcomeBack: "Chào mừng trở lại",
        startJourney: "Bắt đầu hành trình của bạn",
        subtitle: "Mỗi ngày một bước, cùng nhau tiến bộ.",
        error: "Xác thực thất bại. Vui lòng thử lại.",
        noAccount: "Chưa có tài khoản?",
        haveAccount: "Đã có tài khoản?"
      },
      dashboard: {
        welcome: "Xin chào, {{name}}",
        streak: "Chuỗi ngày",
        level: "Cấp độ {{level}}",
        checkIn: "Điểm danh hàng ngày",
        history: "Lịch sử",
        logout: "Đăng xuất"
      },
      emotions: {
        happy: "Vui vẻ",
        sad: "Buồn",
        angry: "Giận dữ",
        anxious: "Lo âu",
        lonely: "Cô đơn",
        grateful: "Biết ơn",
        hopeful: "Hy vọng",
        struggling: "Khó khăn"
      }
    }
  },
  es: {
    translation: {
      auth: {
        login: "Iniciar Sesión",
        signup: "Registrarse",
        email: "Correo Electrónico",
        password: "Contraseña",
        name: "Nombre",
        submitLogin: "Comenzar Viaje",
        submitSignup: "Crear Cuenta",
        google: "Continuar con Google",
        welcomeBack: "Bienvenido de nuevo",
        startJourney: "Comienza tu viaje",
        subtitle: "Un día a la vez, juntos.",
        noAccount: "¿No tienes cuenta?",
        haveAccount: "¿Ya tienes cuenta?"
      }
    }
  },
  pt: {
    translation: {
      auth: {
        login: "Entrar",
        signup: "Inscrever-se",
        email: "Email",
        password: "Senha",
        name: "Nome",
        submitLogin: "Começar Jornada",
        submitSignup: "Criar Conta",
        google: "Continuar com Google",
        welcomeBack: "Bem-vindo de volta",
        startJourney: "Comece sua jornada",
        subtitle: "Um dia de cada vez, juntos.",
        noAccount: "Não tem uma conta?",
        haveAccount: "Já tem uma conta?"
      }
    }
  },
  ar: {
    translation: {
      auth: {
        login: "تسجيل الدخول",
        signup: "اشتراك",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        name: "الاسم",
        submitLogin: "ابدأ الرحلة",
        submitSignup: "إنشاء حساب",
        google: "الاستمرار مع Google",
        welcomeBack: "مرحبًا بعودتك",
        startJourney: "ابدأ رحلتك",
        subtitle: "يومًا بيوم، معًا.",
        noAccount: "ليس لديك حساب؟",
        haveAccount: "هل لديك حساب بالفعل؟"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

export default i18n;