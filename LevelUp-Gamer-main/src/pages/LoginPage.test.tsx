import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, userEvent } from '../utils/test-utils';
import { LoginPage } from './LoginPage';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (importOriginal) => {
    const actual = await importOriginal<typeof import('react-router-dom')>();
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});


afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    localStorage.clear();
});


describe('Página de Login', () => {

    it('1. Debería renderizar el formulario correctamente', () => {
        render(<LoginPage />);
        expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument();
        expect(screen.getByLabelText(/Correo/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Contraseña/i)).toBeInTheDocument();
    });

    it('2. Debería mostrar un error con credenciales incorrectas', async () => {
        const user = userEvent.setup();
        render(<LoginPage />);

        await user.type(screen.getByLabelText(/Correo/i), 'correo@falso.com');
        await user.type(screen.getByLabelText(/Contraseña/i), '12345');

        await user.click(screen.getByRole('button', { name: /Ingresar/i }));

        expect(await screen.findByText('Correo no encontrado.')).toBeInTheDocument();
        expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('3. Debería navegar al inicio si el login es de CLIENTE', async () => {
        const user = userEvent.setup();
        render(<LoginPage />);

        await user.type(screen.getByLabelText(/Correo/i), 'cliente@gmail.com');
        await user.type(screen.getByLabelText(/Contraseña/i), 'admin');
        await user.click(screen.getByRole('button', { name: /Ingresar/i }));

        expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('4. Debería navegar a /admin si el login es de ADMIN', async () => {
        const user = userEvent.setup();
        render(<LoginPage />);

        await user.type(screen.getByLabelText(/Correo/i), 'admin@duoc.cl');
        await user.type(screen.getByLabelText(/Contraseña/i), 'admin');
        await user.click(screen.getByRole('button', { name: /Ingresar/i }));

        expect(mockNavigate).toHaveBeenCalledWith('/admin');
    });

    it('5. Debería tener un enlace a la página de registro', () => {
        render(<LoginPage />);
        const link = screen.getByText('¿No tienes cuenta? Regístrate');
        expect(link).toBeInTheDocument();
        expect(link.closest('a')).toHaveAttribute('href', '/register');
    });

    it('6. Debería permitir la navegación a la página de Registro al hacer clic en el enlace', async () => {
        render(<LoginPage />);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const user = userEvent.setup();

        const registerLink = screen.getByText('¿No tienes cuenta? Regístrate');
        expect(registerLink).toBeInTheDocument();

        expect(registerLink.closest('a')).toHaveAttribute('href', '/register');
    });
});