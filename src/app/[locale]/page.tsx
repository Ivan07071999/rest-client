import LocaleSwitcher from '@/shared/LocaleSwitcher/LocaleSwitcher';

export default async function Page({ params }: { params: { locale: string } }) {
  const { locale } = await params;
  return (
    <>
      <p>Current locale: {locale}</p>
      <LocaleSwitcher />
    </>
  );
}
