import React, { useState } from 'react';
import PhoneCard from '../../components/PhoneCard';
import phonesData from '../../data/phones';
const Home = () => {

  const [phones, setPhones] = useState(phonesData);

  return (
    <div className="phone-container">

      {phones.map((item) => (
        <PhoneCard
          key={item.id}
          phone={item}
        />
      ))}

    </div>
  );
};

export default Home;