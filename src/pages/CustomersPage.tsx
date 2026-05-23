import { useState } from "react";
import {
    useCreateCustomer,
    useCustomers,
    useDeleteCustomer,
    useUpdateCustomer
} from "../api/customers.queries";

import type { Customer } from "../api/customers";

export default function CustomersPage() {

    const { data = [], isLoading, isError, error, refetch } = useCustomers();

    const createMut = useCreateCustomer();
    const deleteMut = useDeleteCustomer();
    const updateMut = useUpdateCustomer();
    /*esta linea me indica los elementos que estoy a editar */
    const [editingId, setEditingId] = useState<number | null>(null);

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    // llama el cliente que quiero editar
    function startEdit(c: Customer) {
        setEditingId(c.id);
        setFullName(c.fullName);
        setEmail(c.email);
        setPhone(c.phone ?? "");
    }

    //  este crea y actualiza a los clientes
    async function onCreate(e: React.FormEvent) {
        e.preventDefault();

        try {
            if (editingId) {
                await updateMut.mutateAsync({
                    id: editingId,
                    dto: {
                        fullName,
                        email,
                        phone
                    }
                });

                setEditingId(null);
            } else {
                await createMut.mutateAsync({
                    fullName,
                    email,
                    phone
                });
            }

            // limpiar formulario 
            setFullName("");
            setEmail("");
            setPhone("");

        } catch (error) {
            console.error("Error:", error);
        }
    }

    return (
        <div className="min-h-screen bg-slate-50">

            {/* HEADER */}
            <header className="border-b bg-white">
                <div className="mx-auto max-w-5xl px-4 py-4 flex justify-between">
                    <h1 className="text-xl font-semibold">Customers</h1>

                    <button
                        className="rounded-lg border px-3 py-2"
                        onClick={() => refetch()}
                    >
                        Refrescar
                    </button>
                </div>
            </header>

           
            <main className="mx-auto max-w-5xl px-4 py-6 space-y-4">

            
                <form
                    onSubmit={onCreate}
                    className="rounded-xl border bg-white p-4 space-y-3"
                >

                    <p className="text-sm text-slate-600">
                        {editingId ? "Editando cliente" : "Crear cliente"}
                    </p>

                    <input
                        className="w-full border rounded-lg px-3 py-2"
                        placeholder="Nombre"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />

                    <input
                        className="w-full border rounded-lg px-3 py-2"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        className="w-full border rounded-lg px-3 py-2"
                        placeholder="Teléfono"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />

                    <button
                        className="bg-black text-white px-4 py-2 rounded"
                        disabled={createMut.isPending || updateMut.isPending}
                    >
                        {editingId
                            ? updateMut.isPending
                                ? "Actualizando..."
                                : "Actualizar"
                            : createMut.isPending
                                ? "Creando..."
                                : "Crear"}
                    </button>

                </form>

                {/* TABLE */}
                <div className="rounded-xl border bg-white">

                    <div className="p-4 border-b">
                        {isLoading && <p>Cargando...</p>}
                        {isError && <p className="text-red-600">{String(error)}</p>}
                        {!isLoading && !isError && (
                            <p>{data.length} registros</p>
                        )}
                    </div>

                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 text-left">
                            <tr>
                                <th className="p-3">Nombre</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Teléfono</th>
                                <th className="p-3">Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data.map((c: Customer) => (
                                <tr key={c.id} className="border-t">

                                    <td className="p-3">{c.fullName}</td>
                                    <td className="p-3">{c.email}</td>
                                    <td className="p-3">{c.phone}</td>

                                    <td className="p-3 space-x-2">

                                        {/* EDITAR */}
                                        <button
                                            type="button"
                                            className="text-blue-600 border px-2 py-1 rounded"
                                            onClick={() => startEdit(c)}
                                        >
                                            Editar
                                        </button>

                                        {/* BORRAR */}
                                        <button
                                            type="button"
                                            className="text-red-600 border px-2 py-1 rounded"
                                            disabled={deleteMut.isPending}
                                            onClick={() => {
                                                if (!confirm("¿Eliminar cliente?")) return;
                                                deleteMut.mutate(c.id);
                                            }}
                                        >
                                            Borrar
                                        </button>

                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>

                </div>

            </main>
        </div>
    );
}