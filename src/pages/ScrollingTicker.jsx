
const InfiniteTicker = () => {
  const messages = [
    "🎉 خصم 20% على الفساتين الجديدة - كود: NEW20",
    "🚚 توصيل سريع خلال 24 ساعة في الرياض",
    "⭐ تخفيضات الصيف حتى 50% على مجموعات مختارة",
  ];

  return (
    <div className="ticker-container">
      <div className="ticker-content">
        {messages.map((msg, index) => (
          <span key={index} className="ticker-item">
            {msg} &nbsp; • &nbsp;
          </span>
        ))}
      </div>
    </div>
  );
};

export default InfiniteTicker;
