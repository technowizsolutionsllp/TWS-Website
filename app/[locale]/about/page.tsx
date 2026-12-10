import AboutView, { aboutMetadata } from '../../views/AboutView';
import { localeStaticParams, resolveLocale, type LocaleParams } from '../../i18n/params';

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams) {
  return aboutMetadata(await resolveLocale(params));
}

export default async function LocalizedAbout({ params }: LocaleParams) {
  return <AboutView locale={await resolveLocale(params)} />;
}
