import { createContext, Dispatch, use } from "react";

import { NavigationActionType } from "./actions";
import { NavigationState, navigationStateInitial } from "./state";

export type NavigationContextType = {
  navigationState: NavigationState;
  navigationDispatch: Dispatch<NavigationActionType>;
};

const NavigationContext = createContext<NavigationContextType>({
  navigationState: navigationStateInitial,
  navigationDispatch: () => {
    /* void */
  },
});

export const useNavigation = () => use(NavigationContext);

export default NavigationContext;
