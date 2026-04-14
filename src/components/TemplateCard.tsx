export default function TemplateCard({ name, isSelected, onClick, previewImage }) {
  return (
    <div
      onClick={onClick}
      className={`border rounded-xl p-3 cursor-pointer transition-all hover:shadow-md ${
        isSelected ? "border-gold ring-2 ring-gold/50 bg-navy" : "border-gold/30 bg-navy/70"
      }`}
    >
      <div className="h-32 bg-darkblue rounded mb-2 flex items-center justify-center text-light text-sm">
        {previewImage ? <img src={previewImage} alt={name} className="h-full w-full object-cover rounded" /> : name}
      </div>
      <p className="text-center font-medium capitalize text-gold">{name}</p>
    </div>
  );
}