import HomeView, { homeMetadata } from '../views/HomeView';
import { localeStaticParams, resolveLocale, type LocaleParams } from '../i18n/params';

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams) {
  return homeMetadata(await resolveLocale(params));
}

export default async function LocalizedHome({ params }: LocaleParams) {
  return <HomeView locale={await resolveLocale(params)} />;
}
