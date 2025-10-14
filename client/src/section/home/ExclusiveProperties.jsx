import React from "react";
import SectionTitle from "../../components/common/SectionTitle";
import { properties } from "../../data/properties";
import PropertyCard from "../../components/ui/PropertyCard";

const ExclusiveProperties = () => {
  const exclusiveProperties = properties.filter((p) =>
    p.tags.includes("Exclusive")
  );
  return (
    <div className="p-4 mt-5">
      <SectionTitle
        title="Exclusive Properties by HomeQuest"
        color="black"
        size="md"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-3">
        {exclusiveProperties.map((property) => (
          <PropertyCard property={property} key={property.id} />
        ))}
      </div>
    </div>
  );
};

export default ExclusiveProperties;
