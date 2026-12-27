import { useAuth } from "../Contexts/AuthContext";
import CommonCard from "../Components/common/Card";

export default function ProfileSettingsPage() {
  const { user } = useAuth();

  return (
    <section className="profile-settings-page">
      <h2>Настройки профиля</h2>
      <CommonCard>
        <p>Имя аккаунта: <strong>{user?.name}</strong></p>
        <p>Email для входа: <strong>{user?.email}</strong></p>
        <p>Предпочитаемый жанр: <strong>{user?.favoriteGenre || "Не указан"}</strong></p>
        <p className="muted-note">
          Данные учебного аккаунта сохраняются в localStorage этого браузера.
        </p>
      </CommonCard>
    </section>
  );
}