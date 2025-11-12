import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

//datos para el dropdown
const shippingData: { [region: string]: string[] } = {
    "Biobío": ["Concepción", "Talcahuano", "Los Ángeles", "Coronel", "Hualpén"],
    "Metropolitana": ["Santiago", "Providencia", "Las Condes", "Puente Alto", "Maipú", "La Florida"],
    "Valparaíso": ["Valparaíso", "Viña del Mar", "Quilpué", "San Antonio", "Concón"]
};
const regions = Object.keys(shippingData);

type FormErrors = {
    firstName?: string;
    lastName?: string;
    email?: string;
    address?: string;
    region?: string;
    city?: string;
    ccName?: string;
    ccNumber?: string;
    ccExpiration?: string;
    ccCvv?: string;
};


export const CheckoutPage = () => {
    const { items, formatCLP } = useCart();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        region: "",
        city: "",
        ccName: "",
        ccNumber: "",
        ccExpiration: "",
        ccCvv: ""
    });
    const [availableCities, setAvailableCities] = useState<string[]>([]);
    const [errors, setErrors] = useState<FormErrors>({});

    if (items.length === 0) {
        return <Navigate to="/products" replace />;
    }

    const totalAmount = items.reduce((acc, p) => acc + p.price * p.qty, 0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
        if (name === "region") {
            setAvailableCities(shippingData[value] || []);
            setFormData(prev => ({ ...prev, city: "" }));
        }
    };
    const handleNumericChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, maxLength } = e.target;
        const numericValue = value.replace(/[^0-9]/g, "");
        if (numericValue.length <= maxLength) {
            setFormData(prev => ({ ...prev, [name]: numericValue }));
        }
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.firstName) newErrors.firstName = "El nombre es obligatorio.";
        if (!formData.lastName) newErrors.lastName = "El apellido es obligatorio.";
        if (!formData.email) newErrors.email = "El correo es obligatorio.";
        if (!formData.address) newErrors.address = "La dirección es obligatoria.";
        if (!formData.region) newErrors.region = "La región es obligatoria.";
        if (!formData.city) newErrors.city = "La ciudad es obligatoria.";
        if (!formData.ccName) newErrors.ccName = "El nombre en la tarjeta es obligatorio.";
        if (!formData.ccNumber) newErrors.ccNumber = "El número de tarjeta es obligatorio.";
        else if (formData.ccNumber.length !== 16) newErrors.ccNumber = "La tarjeta debe tener 16 dígitos.";
        if (!formData.ccExpiration) newErrors.ccExpiration = "El vencimiento es obligatorio.";
        else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(formData.ccExpiration)) {
            newErrors.ccExpiration = "Formato debe ser MM/AA (ej: 07/25).";
        }
        if (!formData.ccCvv) newErrors.ccCvv = "El CVV es obligatorio.";
        else if (formData.ccCvv.length !== 3) newErrors.ccCvv = "El CVV debe tener 3 dígitos.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const orderId = 'nro-' + Date.now().toString().slice(-6);

        navigate('/order-status', {
            replace: true,
            state: {
                status: 'success',
                orderId: orderId,
                shippingDetails: formData,
                cartItems: items,
                totalAmount: totalAmount
            }
        });
    };

    const inputClasses = "form-control bg-dark text-white border-secondary";
    const selectClasses = "form-select bg-dark text-white border-secondary";

    return (
        <>
            <main className="container py-5">
                <header className="text-center">
                    <h1 className="display-6 fw-bold title mb-1">Finalizar Compra</h1>
                    <p className="lead text-secondary mb-4">Ya casi es tuyo. Revisa tu pedido.</p>
                </header>

                <div className="row g-5">
                    <div className="col-lg-7">
                        <form id="checkoutForm" onSubmit={handleSubmit} noValidate>

                            <h4 className="mb-3 text-accent">Datos de Envío</h4>
                            <div className="row g-3">
                                <div className="col-sm-6">
                                    <label htmlFor="firstName" className="form-label">Nombre</label>
                                    <input type="text" className={inputClasses} id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} />
                                    {errors.firstName && <div className="invalid-feedback d-block">{errors.firstName}</div>}
                                </div>
                                <div className="col-sm-6">
                                    <label htmlFor="lastName" className="form-label">Apellidos</label>
                                    <input type="text" className={inputClasses} id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} />
                                    {errors.lastName && <div className="invalid-feedback d-block">{errors.lastName}</div>}
                                </div>
                                <div className="col-12">
                                    <label htmlFor="email" className="form-label">Correo</label>
                                    <input type="email" className={inputClasses} id="email" name="email" placeholder="tu@correo.com" value={formData.email} onChange={handleChange} />
                                    {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                                </div>
                                <div className="col-12">
                                    <label htmlFor="address" className="form-label">Dirección</label>
                                    <input type="text" className={inputClasses} id="address" name="address" placeholder="Av. Siempre Viva 123" value={formData.address} onChange={handleChange} />
                                    {errors.address && <div className="invalid-feedback d-block">{errors.address}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="region" className="form-label">Región</label>
                                    <select className={selectClasses} id="region" name="region" value={formData.region} onChange={handleChange}>
                                        <option value="">Seleccionar...</option>
                                        {regions.map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                    {errors.region && <div className="invalid-feedback d-block">{errors.region}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="city" className="form-label">Ciudad</label>
                                    <select className={selectClasses} id="city" name="city" value={formData.city} onChange={handleChange} disabled={availableCities.length === 0}>
                                        <option value="">{formData.region ? "Seleccionar..." : "Elige una región"}</option>
                                        {availableCities.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                    {errors.city && <div className="invalid-feedback d-block">{errors.city}</div>}
                                </div>
                            </div>

                            <hr className="my-4" />

                            <h4 className="mb-3 text-accent">Datos de Pago</h4>
                            <p className="text-secondary small">
                                Simulación. Puedes usar datos falsos.
                            </p>
                            <div className="row gy-3">
                                <div className="col-md-12">
                                    <label htmlFor="ccName" className="form-label">Nombre en la tarjeta</label>
                                    <input type="text" className={inputClasses} id="ccName" name="ccName" value={formData.ccName} onChange={handleChange} />
                                    {errors.ccName && <div className="invalid-feedback d-block">{errors.ccName}</div>}
                                </div>
                                <div className="col-md-8">
                                    <label htmlFor="ccNumber" className="form-label">Número de tarjeta</label>
                                    <input type="text" className={inputClasses} id="ccNumber" name="ccNumber" placeholder="---- ---- ---- ----"
                                        value={formData.ccNumber}
                                        onChange={handleNumericChange}
                                        maxLength={16} />
                                    {errors.ccNumber && <div className="invalid-feedback d-block">{errors.ccNumber}</div>}
                                </div>
                                <div className="col-md-2">
                                    <label htmlFor="ccExpiration" className="form-label">Vencimiento</label>
                                    <input type="text" className={inputClasses} id="ccExpiration" name="ccExpiration" placeholder="MM/AA"
                                        value={formData.ccExpiration}
                                        onChange={handleChange}
                                        maxLength={5} />
                                    {errors.ccExpiration && <div className="invalid-feedback d-block">{errors.ccExpiration}</div>}
                                </div>
                                <div className="col-md-2">
                                    <label htmlFor="ccCvv" className="form-label">CVV</label>
                                    <input type="text" className={inputClasses} id="ccCvv" name="ccCvv" placeholder="123"
                                        value={formData.ccCvv}
                                        onChange={handleNumericChange}
                                        maxLength={3} />
                                    {errors.ccCvv && <div className="invalid-feedback d-block">{errors.ccCvv}</div>}
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className="col-lg-5">
                        <h4 className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-accent">Tu Pedido</span>
                            <span className="badge bg-accent text-dark rounded-pill">{items.length}</span>
                        </h4>
                        <ul className="list-group mb-3 glass-card">
                            {items.map(item => (
                                <li key={item.id} className="list-group-item d-flex justify-content-between lh-sm bg-transparent text-white border-secondary">
                                    <div>
                                        <h6 className="my-0">{item.title}</h6>
                                        <small className="text-secondary">Cantidad: {item.qty}</small>
                                    </div>
                                    <span className="text-white">{formatCLP(item.price * item.qty)}</span>
                                </li>
                            ))}

                            <li className="list-group-item d-flex justify-content-between bg-transparent text-white border-secondary">
                                <span className="fw-bold">Total (CLP)</span>
                                <strong>{formatCLP(totalAmount)}</strong>
                            </li>
                        </ul>

                        <button
                            className="btn btn-accent btn-lg w-100"
                            type="submit"
                            form="checkoutForm"
                        >
                            Pagar Ahora
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
};