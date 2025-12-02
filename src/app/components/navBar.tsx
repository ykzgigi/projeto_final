'use client';
import { useRouter } from 'next/navigation';

export default function NavBar({ texto }: {texto:string}) {
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem('logged');
        localStorage.removeItem('userName');
        router.push('/');
    };

    return (
        <nav className="w-full bg-white shadow-md p-4 flex justify-between items-center">
                        <img
                            src="../Logos/inicialLogo.png"
                            alt="Logo inicial"
                            style={{ width: '150px'}}
                        />
            <div className='flex gap-10 items-center'>
            <ul className='flex gap-3 items-center'>
                <li><a href="/dashboard">Dashboard</a></li>
                <li><a href="/produtos">Produtos</a></li>
            </ul>
            <button
                onClick={handleLogout}
                style={{
                backgroundColor: '#f5deb3',
                padding: '10px 40px',
                color: 'black',
                borderRadius: '100px'
                }}>
                Sair
            </button>
            </div>
        </nav>
    );
}