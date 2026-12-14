import { Provider } from 'react-redux';
import { store } from './redux/store';

import RootNavigator from './NAVIGATION/RootNavigator';

export default function App() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}
