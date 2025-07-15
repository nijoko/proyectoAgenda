// components/MedicalPromotionCard.tsx
'use client';

type ItemPriceProps = {
  type: string;
  price: string;
  sessions: number;
  description: string;
};

const ItemPrice: React.FC<ItemPriceProps> = ({
  type,
  price,
  sessions,
  description,
}) => {
  return (
    <div className="card">
      <h2>{type}</h2>
      <div className="">${price}</div>
      <div className="">
        {sessions} {sessions === 1 ? 'sesión' : 'sesiones'}
      </div>
      <p>{description}</p>
    </div>
  );
};

export default ItemPrice;
