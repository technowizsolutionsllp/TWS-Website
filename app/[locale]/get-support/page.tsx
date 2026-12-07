import SupportView, { supportMetadata } from '../../views/SupportView';
import { localeStaticParams, resolveLocale, type LocaleParams } from '../../i18n/params';

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: LocaleParams) {
  return supportMetadata(await resolveLocale(params));
}

export default async function LocalizedSupport({ params }: LocaleParams) {
  return <SupportView locale={await resolveLocale(params)} />;
}
