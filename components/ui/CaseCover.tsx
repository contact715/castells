import React from 'react';

/*
  Обложка кейса.

  До 23 августа 2026 на карточках стояли фотографии со стокового банка, причём
  у двух кейсов — одна и та же картинка с синей машиной. Владелец: «фото со
  стока, скриншоты сайтов».

  Настоящий снимок есть там, где мы строили сайт и он даёт себя снять:
  Roman Service. Сайт Five Star Comfort закрыт защитой от ботов, у остальных
  клиентов веб-проекта не было вовсе.

  Поэтому обложка одна на два случая: есть снимок — показываем его, нет —
  рисуем фирменную плашку с именем клиента и нишей. Чужую фотографию,
  выдаваемую за работу, не показываем ни в каком случае.
*/

interface CaseCoverProps {
  image?: string;
  client?: string;
  industry?: string;
  /** Что на снимке. Бренд и макет нельзя подписывать «сайт, который мы построили». */
  cover?: 'site' | 'design' | 'brand';
  className?: string;
  priority?: boolean;
}

/** Подпись обложки, одна на карточку, страницу кейса и читалку экрана. */
export const coverAlt = (client: string, cover: 'site' | 'design' | 'brand' = 'site') =>
  cover === 'brand'
    ? `Brand design for ${client}`
    : cover === 'design'
      ? `Design of the new ${client} website`
      : `The website we built for ${client}`;

const CaseCover: React.FC<CaseCoverProps> = ({
  image,
  client = '',
  industry,
  cover,
  className = '',
  priority = false,
}) => {
  if (image) {
    return (
      /*
        Обычный img, а не OptimizedImage: та заворачивает картинку в коробку
        1600x1000 точек, и на узкой карточке был виден только верхний угол.
      */
      <img
        src={image}
        alt={coverAlt(client, cover)}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }

  const initials = client
    .split(' ')
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <div
      className={`bg-[#1f1d1c] flex flex-col items-center justify-center text-center px-6 ${className}`}
      aria-label={client}
    >
      <span className="font-display text-5xl md:text-6xl text-white/15 leading-none mb-3 select-none">
        {initials}
      </span>
      <span className="font-display text-xl md:text-2xl text-white/80 leading-tight">{client}</span>
      {industry && (
        <span className="text-[11px] font-semibold tracking-wide text-white/40 mt-2">
          {industry}
        </span>
      )}
    </div>
  );
};

export default CaseCover;
