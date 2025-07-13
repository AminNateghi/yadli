// import React, { useState, useEffect, useRef } from 'react';
// import { Input, Popup, List } from 'antd-mobile';
// import { IVehiclesBrand, VEHICLE_BRANDS } from '@assets/data/vehicles-data';
// import { useTranslation } from '@components/language-switcher/useTranslation';

// const SuggestionInput: React.FC = () => {
//   const { language } = useTranslation();
//   const [inputValue, setInputValue] = useState<string>('');
//   const [suggestions, setSuggestions] = useState<IVehiclesBrand[]>([]);
//   const [showSuggestions, setShowSuggestions] = useState<boolean>(false);

//   const handleInputChange = (value: string) => {
//     setInputValue(value);
//     if (value.length > 0) {
//       const filtered = VEHICLE_BRANDS.flat().filter(
//         item =>   item?.nameEn.toLowerCase().includes(value.toLowerCase()) || item?.nameFa.includes(value)
//       );
//       setSuggestions(filtered);
//       setShowSuggestions(filtered.length > 0);
//     } else {
//       setSuggestions([]);
//       setShowSuggestions(false);
//     }
//   };

//   const handleSelectSuggestion = (item: IVehiclesBrand) => {
//     console.log(language);
//     console.log(item);

//     setInputValue(language == 'en' ? item.nameEn : item.nameFa);
//     setSuggestions([]);
//     setShowSuggestions(false);
//   };

//   useEffect(() => {
//     // const handleClickOutside = () => {
//     //   if (!inputValue) {
//     //     setShowSuggestions(false);
//     //   }
//     // };

//     // document.addEventListener('mousedown', handleClickOutside);
//     // return () => {
//     //   document.removeEventListener('mousedown', handleClickOutside);
//     // };
//   }, []);

//   return (
//     <div>

//         <Input
//           value={inputValue}
//           onChange={handleInputChange}
//           onFocus={() => {
//             if (inputValue.length > 0 && suggestions.length > 0) {
//               setShowSuggestions(true);
//             }
//           }}
//         />


//       {showSuggestions && (
//         <div className='suggestion-box'>
//           {suggestions.length > 0 ? (
//             <List header='Suggestions' >
//               {suggestions.map(item => (
//                 <List.Item
//                   key={item.nameEn}
//                   onClick={() => handleSelectSuggestion(item)}
//                 >
//                   {language == 'en' ? item.nameEn : item.nameFa}
//                 </List.Item>
//               ))}
//             </List>
//           ) : (
//             <div style={{ padding: '16px', textAlign: 'center', color: '#999' }}>No suggestions</div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SuggestionInput;
