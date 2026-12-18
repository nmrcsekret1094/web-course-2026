
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);



































// function EmptyMessage({message}) {
//
//     return (
//         <p className='empty-message'>
//             {message}
//             </p>);
//
//     }
//
// export default EmptyMessage;


// function Clear({cl}){
//
//     return (
//
//         <button onClick={cl}>
//         Очистить все
//         </button>
//         );
//     }
//
// export default Clear;