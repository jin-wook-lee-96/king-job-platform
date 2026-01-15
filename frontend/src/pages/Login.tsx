import { Mail } from 'lucide-react';


const Login = () => {
    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-b from-primary-50/50 to-white px-4 py-12">
            <div className="w-full max-w-[420px] bg-white rounded-3xl shadow-xl shadow-primary-900/5 p-8 sm:p-10 border border-slate-100 relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 to-accent-400" />

                <div className="text-center mb-10">
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">로그인</h1>
                    <p className="text-slate-500">아이들림에 오신 것을 환영합니다!</p>
                </div>

                <div className="space-y-4">
                    {/* Kakao Login */}
                    <button className="w-full flex items-center justify-center gap-3 bg-[#FEE500] hover:bg-[#FDD835] text-[#3c1e1e] py-3.5 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md active:scale-98">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/e/e3/KakaoTalk_logo.svg" alt="Kakao" className="w-5 h-5" />
                        카카오로 3초 만에 시작하기
                    </button>

                    {/* Naver Login */}
                    <button className="w-full flex items-center justify-center gap-3 bg-[#03C75A] hover:bg-[#02b351] text-white py-3.5 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md active:scale-98">
                        <span className="font-black text-lg">N</span>
                        네이버로 로그인
                    </button>

                    {/* Google Login */}
                    <button className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-3.5 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md active:scale-98">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5 h-5" />
                        구글로 로그인
                    </button>
                </div>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-100"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-slate-400">또는 이메일로 로그인</span>
                    </div>
                </div>

                <form className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">이메일</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-slate-900"
                            placeholder="example@email.com"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">비밀번호</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-slate-900"
                            placeholder="비밀번호를 입력해주세요"
                        />
                    </div>

                    <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-slate-900/20 hover:shadow-xl active:scale-98 flex items-center justify-center gap-2 mt-2">
                        <Mail className="w-5 h-5" />
                        이메일로 로그인
                    </button>
                </form>

                <div className="mt-8 text-center flex items-center justify-between text-sm text-slate-500">
                    <button className="hover:text-primary-600 transition-colors">비밀번호 찾기</button>
                    <span className="w-px h-3 bg-slate-200" />
                    <button className="hover:text-primary-600 transition-colors">회원가입</button>
                </div>
            </div>
        </div>
    );
};

export default Login;
