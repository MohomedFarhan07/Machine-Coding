const ProductCard = ({ data }) => {
  const { id, title, price, description, thumbnail, discountPercentage } = data;
  return (
    <div className="m-4 p-4 border border-solid border-black">
      <img className="h-48 object-fill" alt="product" src={thumbnail} />
      <h1 className="p-2 font-bold text-xl w-72">
        {id} - {title}
      </h1>
      <h2 className="p-1 text-lg">
        Rs.{price} - discount of {discountPercentage}
      </h2>
      <p className="p-1 text-md w-72">{description}</p>
    </div>
  );
};

export default ProductCard;
