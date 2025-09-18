interface SubPageBannerProps {
  image: string;
  title: string;
  subtitle: string;
}

export default function SubPageBanner({ image, title, subtitle }: SubPageBannerProps) {
  return (
    <section
      className="relative h-[500px] bg-cover bg-center flex items-center justify-center text-white text-center px-4"
      style={{ backgroundImage: `url('${image}')` }}
    >
      <div className="bg-black/50 w-full h-full absolute top-0 left-0 z-0" />
      <div className="relative z-10 mt-44">
        <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-4 text-lg md:text-xl">{subtitle}</p>
      </div>
    </section>
  );
}
