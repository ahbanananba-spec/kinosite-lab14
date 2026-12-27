import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import Input from "../Components/common/Input";
import Select from "../Components/common/Select";
import Button from "../Components/common/Button";

const initialForm = {
  name: "",
  email: "",
  password: "",
  favoriteGenre: "",
  newsletter: false,
};

const genreOptions = [
  { value: "", label: "Выберите жанр" },
  { value: "Боевик", label: "Боевик" },
  { value: "Комедия", label: "Комедия" },
  { value: "Драма", label: "Драма" },
  { value: "Фантастика", label: "Фантастика" },
  { value: "Ужасы", label: "Ужасы" },
  { value: "Анимация", label: "Анимация" },
];

export default function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const { register } = useAuth();

  const navigate = useNavigate();

  // Обработка изменений контролируемых полей.
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      form: "",
    }));
  };

  // Проверка формы.
  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Введите имя.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Введите email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Введите корректный email.";
    }

    if (form.password.length < 6) {
      nextErrors.password =
        "Пароль должен содержать минимум 6 символов.";
    }

    if (!form.favoriteGenre) {
      nextErrors.favoriteGenre = "Выберите любимый жанр.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      register(form);

      // Переход в личный кабинет после регистрации.
      navigate("/profile", {
        replace: true,
        state: {
          registrationSuccess: true,
        },
      });
    } catch (error) {
      setErrors({
        form: error.message,
      });
    }
  };

  // Очистка формы.
  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
  };

  return (
    <section className="auth-page">
      <h1 className="page-title">
        Регистрация в KinoSite
      </h1>

      <p>
        Создай аккаунт, чтобы сохранять профиль
        и историю заказов.
      </p>

      <form
        className="register-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <Input
          label="Имя"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Как к тебе обращаться?"
          error={errors.name}
          autoComplete="name"
          required
        />

        <Input
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="name@example.com"
          error={errors.email}
          autoComplete="email"
          required
        />

        <Input
          label="Пароль"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Минимум 6 символов"
          error={errors.password}
          autoComplete="new-password"
          required
        />

        <Select
          label="Любимый жанр"
          name="favoriteGenre"
          value={form.favoriteGenre}
          onChange={handleChange}
          options={genreOptions}
          error={errors.favoriteGenre}
        />

        <label
          className="form-option newsletter-option"
          htmlFor="newsletter"
        >
          <input
            id="newsletter"
            type="checkbox"
            name="newsletter"
            checked={form.newsletter}
            onChange={handleChange}
          />

          Получать новости о премьерах фильмов
        </label>

        {errors.form && (
          <p className="form-error" role="alert">
            {errors.form}
          </p>
        )}

        <div className="form-buttons">
          <Button type="submit">
            Зарегистрироваться
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
          >
            Сбросить форму
          </Button>
        </div>
      </form>

      <p className="auth-switch">
        Уже есть аккаунт?{" "}
        <Link to="/login">
          Войти
        </Link>
      </p>
    </section>
  );
}