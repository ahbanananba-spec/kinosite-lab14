import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import Input from "../Components/common/Input";
import Button from "../Components/common/Button";
const initialForm = { email: "", password: "" };
export default function LoginPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "", form: "" }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = "Введите email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Введите корректный email.";
    }
    if (!form.password) nextErrors.password = "Введите пароль.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    try {
      login(form);
      navigate(location.state?.from || "/profile", { replace: true });
    } catch (error) {
      setErrors({ form: error.message });
    }
  };
  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
  };
  return (
    <section className="auth-page">
      <h1 className="page-title">Вход в KinoSite</h1>
      <p>Войди, чтобы просматривать профиль и историю заказов.</p>
      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="name@example.com"
          error={errors.email}
       />
        <Input
          label="Пароль"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Введите пароль"
          error={errors.password}
        />
        {errors.form && <p className="form-error" role="alert">{errors.form}</p>}
        <div className="form-buttons">
          <Button type="submit">Войти</Button>
          <Button type="button" variant="outline" onClick={handleReset}>Сбросить</Button>
        </div>
      </form>
      <p className="auth-switch">
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
    </section>
  );
}