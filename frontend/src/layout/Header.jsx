import { Link, useNavigate } from "react-router-dom";
import styles from "./Header.module.css";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getProfile } from "@/services/user";
import { deleteCookie } from "@/utils/cookie";

function Header() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["user"],
    queryFn: getProfile,
  });

  const handleLogout = () => {
    deleteCookie();
    queryClient.setQueryData(["user"], null);
    navigate("/auth", { replace: true });
  };

  return (
    <div className={styles.header}>
      <div>
        <Link to="/">
          <img src="divar.svg" alt="divar" className={styles.logo} />
        </Link>
        <span>
          <img src="location.svg" alt="location" />
          <p>تهران</p>
        </span>
      </div>
      <div>
        <div className={styles.profile}>
          <Link to="/auth">
            <span>
              <img src="profile.svg" alt="login" />
              <p>دیوار من</p>
            </span>
          </Link>
          <ul>
            <li>
              <Link to="/dashboard">داشبورد</Link>
            </li>
            {data?.data?.role === "ADMIN" && (
              <li>
                <Link to="/admin">پنل ادمین</Link>
              </li>
            )}
            {data?.data && (
              <li className={styles.logout}>
                <button onClick={handleLogout}>خروج</button>
              </li>
            )}
          </ul>
        </div>
        <Link to="/dashboard" className={styles.button}>
          ثبت آگهی
        </Link>
      </div>
    </div>
  );
}

export default Header;
