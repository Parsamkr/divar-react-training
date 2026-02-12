const setCookie = (tokens) => {
  document.cookie = `accessToken=${tokens.accessToken}; max-age=${60 * 60 * 24}`;
  document.cookie = `refreshToken=${tokens.refreshToken}; max-age=${30 * 60 * 60 * 24}`;
};

const getCookie = (name) => {
  return document.cookie
    .split(";")
    .find((cookie) => cookie.trim().startsWith(`${name}=`))
    ?.split("=")[1];
};

const deleteCookie = () => {
  document.cookie = "accessToken=; max-age=0";
  document.cookie = "refreshToken=; max-age=0";
};

export { setCookie, getCookie, deleteCookie };
