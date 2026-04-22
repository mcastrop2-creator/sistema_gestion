import prisma from '../lib/prisma';
import { revalidatePath } from 'next/cache';

export default async function Home() {
    // 1. Consultas a la base de datos para las estadísticas
    const eventos = await prisma.event.findMany({
        orderBy: { createdAt: 'desc' }
    });

    const totalEventos = eventos.length;
    const montoTotal = eventos.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
    const proximosVencimientos = eventos.filter(e => new Date(e.dueDate) > new Date()).length;

    // 2. Función para GUARDAR
    async function guardarEvento(formData: FormData) {
        "use server";
        const titulo = formData.get("titulo") as string;
        const monto = formData.get("monto") as string;
        const fecha = formData.get("fecha") as string;
        if (!titulo || !fecha) return;

        let usuario = await prisma.user.findFirst();
        if (!usuario) {
            usuario = await prisma.user.create({
                data: { email: "admin@mipanel.com", password: "123", name: "Admin" }
            });
        }

        await prisma.event.create({
            data: {
                title: titulo,
                amount: monto ? Number(monto) : 0,
                dueDate: new Date(fecha),
                userId: usuario.id
            }
        });
        revalidatePath("/");
    }

    // 3. Función para BORRAR
    async function borrarEvento(formData: FormData) {
        "use server";
        const id = formData.get("id") as string;
        await prisma.event.delete({ where: { id: id } });
        revalidatePath("/");
    }

    return (
        <div className="p-8 space-y-8">
            {/* SECCIÓN DE ESTADÍSTICAS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Total Registros</p>
                    <h3 className="text-3xl font-bold text-slate-800">{totalEventos}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Monto Acumulado</p>
                    <h3 className="text-3xl font-bold text-blue-600">${montoTotal.toLocaleString()}</h3>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Próximos Vencimientos</p>
                    <h3 className="text-3xl font-bold text-emerald-600">{proximosVencimientos}</h3>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* COLUMNA IZQUIERDA: FORMULARIO */}
                <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200">
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Nuevo Registro</h2>
                    <form action={guardarEvento} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Concepto</label>
                            <input type="text" name="titulo" required className="w-full rounded-lg border-slate-300 p-2.5 focus:ring-2 focus:ring-blue-500 outline-none border" placeholder="Ej. Alquiler Oficina" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Monto</label>
                                <input type="number" step="0.01" name="monto" required className="w-full rounded-lg border-slate-300 p-2.5 focus:ring-2 focus:ring-blue-500 outline-none border" placeholder="0.00" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Fecha</label>
                                <input type="date" name="fecha" required className="w-full rounded-lg border-slate-300 p-2.5 focus:ring-2 focus:ring-blue-500 outline-none border" />
                            </div>
                        </div>
                        <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition-all shadow-md">
                            + Agregar al Sistema
                        </button>
                    </form>
                </div>

                {/* COLUMNA DERECHA: LISTA RECIENTE */}
                <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200">
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Actividad Reciente</h2>
                    <div className="flow-root">
                        <ul className="-my-5 divide-y divide-slate-100">
                            {eventos.map((evento) => (
                                <li key={evento.id} className="py-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-slate-900 truncate">{evento.title}</p>
                                            <p className="text-xs text-slate-500 uppercase">{new Date(evento.dueDate).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-black text-slate-900">${evento.amount?.toString()}</p>
                                            <form action={borrarEvento}>
                                                <input type="hidden" name="id" value={evento.id} />
                                                <button type="submit" className="text-[10px] text-red-400 hover:text-red-600 font-bold uppercase tracking-widest">Eliminar</button>
                                            </form>
                                        </div>
                                    </div>
                                </li>
                            ))}
                            {eventos.length === 0 && <p className="text-center text-slate-400 py-10">No hay registros hoy</p>}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}