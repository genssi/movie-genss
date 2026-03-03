const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-20 border-t border-slate-800 bg-slate-900/50 py-12 px-4">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                <div className="space-y-2">
                    <h2 className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        MOVIE GENSS
                    </h2>
                    <p className="text-slate-500 text-sm">
                        © {currentYear} Все права защищены. <br />
                        Создано с ❤️ для любителей кино.
                    </p>
                </div>

                <div className="flex gap-8 text-sm font-medium text-slate-400">
                    <a href="#" className="hover:text-white transition-colors">
                        Главная
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        О проекте
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        Контакты
                    </a>
                </div>

                <div className="max-w-[150px] opacity-50 hover:opacity-100 transition-opacity">
                    <img
                        src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb4cd526f7733962060d14813a573f0648c0d33a1cbd3eb83844f975e848.svg"
                        alt="TMDB Logo"
                    />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
