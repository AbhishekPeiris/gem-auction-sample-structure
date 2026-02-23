import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../features/auth/authStore";
import { useLanguageStore } from "../../features/language/languageStore";
import { useTranslation } from "../../features/language/useTranslation";
import Container from "./Container";
import Button from "../../components/ui/Button";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { language, setLanguage } = useLanguageStore();
  const { t } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="border-b bg-white">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-xl title-font">
            Gem Auction
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/auctions" className="hover:text-blue-600">
              {t("navbar.auctions")}
            </Link>

            <Link to="/fixed" className="hover:text-blue-600">
              Store
            </Link>

            {user?.role === "COMPANY" && (
              <Link to="/company/dashboard" className="hover:text-blue-600">
                Company Panel
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            >
              <option value="en">EN</option>
              <option value="si">SI</option>
              <option value="zh">ZH</option>
            </select>

            {!user ? (
              <>
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    {t("navbar.login")}
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">{t("navbar.register")}</Button>
                </Link>
              </>
            ) : (
              <>
                <span className="text-sm text-gray-600">{user.name}</span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  {t("navbar.logout")}
                </Button>
              </>
            )}
          </div>
        </div>
      </Container>
    </nav>
  );
}
