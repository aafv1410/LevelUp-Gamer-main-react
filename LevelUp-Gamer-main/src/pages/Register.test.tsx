import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, userEvent } from '../utils/test-utils'; 
import { Register } from './Register';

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

const validData = {
  run: '123456785',
  nombre: 'Usuario',
  apellidos: 'de Prueba',
  email: 'usuario.nuevo@gmail.com',
  fecha: '1990-01-01',
  direccion: 'Calle Falsa 123',
  password: 'passwordValida123',
};

const fillForm = async (user: ReturnType<typeof userEvent.setup>, overrides = {}) => {
  const data = { ...validData, ...overrides };

  await user.type(screen.getByLabelText(/RUN/i), data.run);
  await user.type(screen.getByLabelText(/^Nombre/i), data.nombre);
  await user.type(screen.getByLabelText(/Apellidos/i), data.apellidos);
  await user.type(screen.getByLabelText(/Correo/i), data.email);
  await user.type(screen.getByLabelText(/Fecha Nacimiento/i), data.fecha);
  await user.type(screen.getByLabelText(/Dirección/i), data.direccion);
  await user.type(screen.getByLabelText(/^Contraseña/i), data.password);
  await user.type(screen.getByLabelText(/Confirmar Contraseña/i), data.password);
};


describe('Página de Registro', () => {

  it('1. Debería mostrar un error si las contraseñas no coinciden', async () => {
    const user = userEvent.setup();
    render(<Register />);

    await fillForm(user); 
    
    await user.clear(screen.getByLabelText(/Confirmar Contraseña/i));
    await user.type(screen.getByLabelText(/Confirmar Contraseña/i), 'esta-no-coincide');

    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));
    
    expect(await screen.findByText('Las contraseñas no coinciden.')).toBeInTheDocument();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('2. Debería mostrar un error si el email no es de un dominio permitido', async () => {
    const user = userEvent.setup();
    render(<Register />);
    
    await fillForm(user, { email: 'test@hotmail.com' });

    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));
    
    expect(await screen.findByText(/Correo inválido o no permitido/i)).toBeInTheDocument();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
  
  it('3. Debería mostrar un error si el email ya existe', async () => {
    const user = userEvent.setup();
    render(<Register />);
    
    await fillForm(user, { email: 'cliente@gmail.com' });

    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));
    
    expect(await screen.findByText('Este correo electrónico ya está registrado.')).toBeInTheDocument();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('5. Debería registrar y navegar a /login en un registro exitoso', async () => {
    const user = userEvent.setup();
    vi.spyOn(window, 'alert').mockImplementation(() => {}); 
    render(<Register />);

    await fillForm(user);
    
    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));

    await vi.waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/login');
    });
  });

});