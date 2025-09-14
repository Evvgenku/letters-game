import { StyleSheet} from 'react-native';
import StackNavigation from './navigate';
import { TimerProvider } from './context/Timer';
import { UsersListProvider } from './context/UsersList';
import { AlfavitProvider } from './context/AlfavitContext';

export default function App() {
  return (
    <UsersListProvider>
      <AlfavitProvider>
        <TimerProvider>
          <StackNavigation />
        </TimerProvider>
      </AlfavitProvider>
    </UsersListProvider>
  );
}

const styles = StyleSheet.create({

});