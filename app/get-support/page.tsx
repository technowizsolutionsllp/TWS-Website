import SupportView, { supportMetadata } from '../views/SupportView';

export const metadata = supportMetadata('en');

export default function GetSupportPage() {
  return <SupportView locale="en" />;
}
