import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

export interface SectionAForm {
  name: string;
  file: string;
}

export interface SectionBForm {
  option: string;
}

export interface SectionCForm {
  agree: boolean;
}

type StepperFormState = {
  currentSection: string;
  sectionA: { name: string; file: string };
  sectionB: { option: string };
  sectionC: { agree: boolean };
};
const initialState: StepperFormState = {
  currentSection: 'fileUpload',
  sectionA: { name: 'File', file: 'Selected' },
  sectionB: { option: '' },
  sectionC: { agree: false }
};

export const StepperFormStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods(store => ({
    setCurrentSection(section: string) {
      patchState(store, { currentSection: section });
    },
    updateSectionA(data: Partial<SectionAForm>) {
      patchState(store, state => ({
        sectionA: { ...state.sectionA, ...data }
      }));
    },
    updateSectionB(data: Partial<SectionBForm>) {
      patchState(store, state => ({
        sectionB: { ...state.sectionB, ...data }
      }));
    },
    updateSectionC(data: Partial<SectionCForm>) {
      patchState(store, state => ({
        sectionC: { ...state.sectionC, ...data }
      }));
    }
  })),
  withComputed(state => ({
    currentSection: () => state.currentSection(),
    sectionA: () => state.sectionA(),
    sectionB: () => state.sectionB(),
    sectionC: () => state.sectionC()
  }))
);
