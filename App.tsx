import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import AuthStack from './src/navigation/AuthStack'
import { Provider } from 'react-redux'
import { persistor, Store } from './src/redux/Store'
import { PersistGate } from 'redux-persist/integration/react'



const App = () => {
  return (
    <Provider store={Store}>
      <PersistGate persistor={persistor}>
      <NavigationContainer>
      <AuthStack />
    </NavigationContainer>
      </PersistGate>
    </Provider>
  )
}

export default App