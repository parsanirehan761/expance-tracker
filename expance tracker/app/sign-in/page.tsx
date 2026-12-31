import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import AuthForm from "@/components/auth-form";

export default function SignInPage() {
  return <><SiteHeader /><AuthForm mode="sign-in" /><SiteFooter /></>;
}
