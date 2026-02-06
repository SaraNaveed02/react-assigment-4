import React from 'react';

const ResourceCard = ({ image, title, description, subDescription }) => (
  <div className="bg-white flex flex-col h-full shadow-sm">
    {/* Card Image */}
    <div className="p-6 pb-4">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-48 object-cover rounded-md"
      />
    </div>
    
    {/* Card Content */}
    <div className="px-6 pb-6 flex flex-col grow">
      <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
        {title}
      </h3>
      <div className="space-y-4 text-gray-500 text-sm leading-relaxed mb-6 grow">
        <p>{description}</p>
        <p>{subDescription}</p>
      </div>
      
      <button className="w-fit bg-[#00bcd4] hover:bg-[#00acc1] text-white font-semibold py-2 px-6 rounded-sm transition-colors text-sm">
        Read more
      </button>
    </div>
  </div>
);

const StayInTheKnow = () => {
  const resources = [
    {
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600",
      title: "Excepteur sint occaecat cupidatat non proident",
      description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos",
      subDescription: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci veli"
    },
    {
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600",
      title: "Quis nostrum exercitationem ullam corporis suscipit laboriosam",
      description: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
      subDescription: "nisi ut aliquid ex ea commodi consequatur autem vel eum iure reprehenderit"
    },
    {
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=600",
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      description: "Coluptatem accusantium doloremque laudantium, totam rem aperiam",
      subDescription: "Aaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."
    }
  ];

  return (
    <section className="relative py-16 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Background split effect */}
      <div className="absolute inset-0 z-0">
        <div className="h-1/2 w-full bg-white"></div>
        <div className="h-1/2 w-full bg-[#f0faff]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#e0f7fa] text-[#00bcd4] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Resources
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">
            Stay <span className="font-bold">in the know</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((res, index) => (
            <ResourceCard key={index} {...res} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StayInTheKnow;