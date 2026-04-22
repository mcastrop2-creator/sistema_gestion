import './globals.css';
import Link from 'next/link';

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es">
            <body className="antialiased bg-gray-100 flex h-screen overflow-hidden">

                {/* MENÚ LATERAL (SIDEBAR) */}
                <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-10">
                    <div className="p-6 mb-4">
                        <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                            Gestión
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">Panel de Administración</p>
                    </div>

                    <nav className="flex-1 px-4 space-y-2">
                        <Link href="/" className="block px-4 py-3 bg-blue-600 text-white rounded-lg font-medium shadow-md">
                            📍 Inicio
                        </Link>
                        <Link href="#" className="block px-4 py-3 hover:bg-slate-800 rounded-lg text-slate-300 transition-colors">
                            📅 Todos los Eventos
                        </Link>
                        <Link href="#" className="block px-4 py-3 hover:bg-slate-800 rounded-lg text-slate-300 transition-colors">
                            ⚙️ Configuración
                        </Link>
                    </nav>

                    <div className="p-6 border-t border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-blue-400">
                                A
                            </div>
                            <div>
                                <p className="text-sm font-semibold">Admin</p>
                                <p className="text-xs text-slate-400">admin@mipanel.com</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* CONTENIDO PRINCIPAL (Aquí se inyecta tu page.tsx) */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>

            </body>
        </html>
    );
}