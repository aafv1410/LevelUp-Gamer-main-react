import { useRef, useState } from "react"
import { useData } from "../contexts/DataContext"; 
import { useNavigate } from "react-router-dom"; 
import { type NewUser } from "../contexts/DataContext";

const allowedEmail = /^[a-zA-Z0-9._%+-]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/
function normalizeRun(v: string){ return v.replace(/\./g,"").replace(/-/g,"").toUpperCase() }
function dvRut(num: number){
  let s = 1, m = 0
  for (; num; num = Math.floor(num/10)) s = (s + num % 10 * (9 - m++ % 6)) % 11
  return s ? String(s - 1) : "K"
}
function isValidRUN(runRaw: string){
  const v = normalizeRun(runRaw)
  if(!/^\d{7,8}[0-9K]$/.test(v)) return false
  const cuerpo = parseInt(v.slice(0, -1), 10)
  const digito = v.slice(-1)
  return dvRut(cuerpo) === digito
}
function isValidAge(isoDate?: string){
  if(!isoDate) return true 
  const d = new Date(isoDate)
  if(Number.isNaN(d.getTime())) return true 
  const today = new Date();
  const eighteenYearsAgo = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
  if (d > eighteenYearsAgo) {
    return "Debes ser mayor de 18 años.";
  }
  const ninetyYearsAgo = new Date(today.getFullYear() - 90, today.getMonth(), today.getDate());
  if (d < ninetyYearsAgo) {
     return "La edad no puede ser 90 años o más.";
  }
  return true; 
}


export const Register = () => {
  const formRef = useRef<HTMLFormElement>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null); 

  const { registerUser } = useData(); 
  const navigate = useNavigate(); 

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null); 
    
    const form = formRef.current!
    const f = new FormData(form)

    const run = String(f.get("regRun") || "")
    const nombre = String(f.get("regNombre") || "")
    const apellidos = String(f.get("regApellidos") || "")
    const email = String(f.get("regEmail") || "")
    const fecha = String(f.get("regFechaNac") || "")
    const direccion = String(f.get("regDireccion") || "")
    const password = String(f.get("regPassword") || "") 
    const confirmPass = String(f.get("regConfirmPass") || "") 

    form.querySelectorAll("input").forEach(i => i.setCustomValidity(""));
    
    // --- Validaciones (sin cambios) ---
    if(!isValidRUN(run)) form.querySelector<HTMLInputElement>("#regRun")!.setCustomValidity("RUN inválido (sin puntos ni guion, con dígito verificador).");
    if(!nombre.trim()) form.querySelector<HTMLInputElement>("#regNombre")!.setCustomValidity("El nombre es obligatorio.");
    if(!apellidos.trim()) form.querySelector<HTMLInputElement>("#regApellidos")!.setCustomValidity("Los apellidos son obligatorios.");
    if(!allowedEmail.test(email)) form.querySelector<HTMLInputElement>("#regEmail")!.setCustomValidity("Correo no permitido. Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.");
    const ageValidation = isValidAge(fecha);
    if(ageValidation !== true) form.querySelector<HTMLInputElement>("#regFechaNac")!.setCustomValidity(ageValidation);
    if(!direccion.trim()) form.querySelector<HTMLInputElement>("#regDireccion")!.setCustomValidity("Dirección requerida (máx 300).");
    if(password.length < 8) form.querySelector<HTMLInputElement>("#regPassword")!.setCustomValidity("La contraseña debe tener al menos 8 caracteres.");
    if(password !== confirmPass) form.querySelector<HTMLInputElement>("#regConfirmPass")!.setCustomValidity("Las contraseñas no coinciden.");

    form.classList.add("was-validated")
    const ok = form.checkValidity()
    if(!ok){ form.reportValidity(); return }

    setSubmitting(true)
    
    const newUser: NewUser = {
      email,
      password,
      nombre,
      apellidos,
      run,
      direccion
    };
    
    const result = registerUser(newUser)
    
    setTimeout(() => {
      setSubmitting(false)
      if (result.success) {
        alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
        form.reset()
        form.classList.remove("was-validated")
        navigate("/login"); 
      } else {
        setSubmitError(result.message); 
        form.querySelector<HTMLInputElement>("#regEmail")!.setCustomValidity(result.message || "Error");
        form.reportValidity();
      }
    }, 600)
  }

  return (
     <>
      <main className="container py-5" style={{ maxWidth: 720 }}>
        <div className="glass-card p-4 p-md-5 rounded-4 shadow-lg border-neon">
          <header className="text-center mb-4">
            <div className="badge text-bg-dark-subtle border border-secondary-subtle px-3 py-2 mb-2">🎮 LevelUp</div>
            <h1 className="h3 fw-bold text-accent mb-1">Crea tu cuenta</h1>
            <p className="text-secondary mb-0">Únete y suma puntos con tus compras</p>
          </header>
          
          {submitError && (
            <div className="alert alert-danger">{submitError}</div>
          )}

          <form ref={formRef} id="registerForm" noValidate onSubmit={onSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <div className="form-floating">
                  <input type="text" className="form-control bg-dark text-white border-secondary" id="regRun" name="regRun" placeholder="19011022K" minLength={7} maxLength={9} required autoComplete="off" />
                  <label htmlFor="regRun">RUN (sin puntos ni guion) *</label>
                  <div className="invalid-feedback">Ingresa un RUN válido.</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-floating">
                  <input type="text" className="form-control bg-dark text-white border-secondary" id="regNombre" name="regNombre" placeholder="Tu nombre" maxLength={50} required autoComplete="off" />
                  <label htmlFor="regNombre">Nombre *</label>
                  <div className="invalid-feedback">El nombre es obligatorio.</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-floating">
                  <input type="text" className="form-control bg-dark text-white border-secondary" id="regApellidos" name="regApellidos" placeholder="Tus apellidos" maxLength={100} required autoComplete="off" />
                  <label htmlFor="regApellidos">Apellidos *</label>
                  <div className="invalid-feedback">Los apellidos son obligatorios.</div>
                </div>
              </div>
              <div className="col-md-8">
                <div className="form-floating">
                  <input type="email" className="form-control bg-dark text-white border-secondary" id="regEmail" name="regEmail" placeholder="ejemplo@duoc.cl" maxLength={100} required autoComplete="off" />
                  <label htmlFor="regEmail">Correo *</label>
                  <div className="invalid-feedback d-block small mt-1">Correo inválido o no permitido (usa @duoc.cl, @profesor.duoc.cl o @gmail.com).</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-floating">
                  <input type="date" className="form-control bg-dark text-white border-secondary" id="regFechaNac" name="regFechaNac" placeholder="1999-01-01" autoComplete="off" />
                  <label htmlFor="regFechaNac">Fecha Nacimiento</label>
                  <div className="invalid-feedback">Debes ser mayor de 18 y menor de 90 años.</div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input type="password" className="form-control bg-dark text-white border-secondary" id="regPassword" name="regPassword" placeholder="Tu contraseña" minLength={8} required autoComplete="new-password" />
                  <label htmlFor="regPassword">Contraseña *</label>
                  <div className="invalid-feedback">La contraseña debe tener al menos 8 caracteres.</div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input type="password" className="form-control bg-dark text-white border-secondary" id="regConfirmPass" name="regConfirmPass" placeholder="Confirma contraseña" minLength={8} required autoComplete="new-password" />
                  <label htmlFor="regConfirmPass">Confirmar Contraseña *</label>
                  <div className="invalid-feedback">Las contraseñas no coinciden.</div>
                </div>
              </div>
              <div className="col-md-8">
                <div className="form-floating">
                  <input type="text" className="form-control bg-dark text-white border-secondary" id="regDireccion" name="regDireccion" placeholder="Tu dirección" maxLength={300} required autoComplete="off" />
                  <label htmlFor="regDireccion">Dirección *</label>
                  <div className="invalid-feedback">Dirección requerida.</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-floating">
                  <input type="text" className="form-control bg-dark text-white border-secondary" id="regReferido" name="regReferido" placeholder="USER123" />
                  <label htmlFor="regReferido">Código Referido (opc)</label>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-accent w-100 mt-4 py-2" disabled={submitting}>
              {submitting ? "Registrando…" : "Crear cuenta"}
            </button>
          </form>
        </div>
      </main>
    </>
  )
}