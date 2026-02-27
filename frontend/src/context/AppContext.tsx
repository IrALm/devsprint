import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { Sprint, Ticket, CreateTicketInput, UpdateTicketInput } from '../models/types';
import { sprintApi, ticketApi } from '../services/api';

// --- State ---
interface AppState {
  sprints: Sprint[];
  activeSprint: Sprint | null;
  loading: boolean;
  error: string | null;
  theme: 'dark' | 'light';
  showDashboard: boolean;
  filterType: string | null;
}

const initialState: AppState = {
  sprints: [],
  activeSprint: null,
  loading: false,
  error: null,
  theme: 'dark',
  showDashboard: false,
  filterType: null,
};

// --- Actions ---
type Action =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_SPRINTS'; payload: Sprint[] }
  | { type: 'ADD_SPRINT'; payload: Sprint }
  | { type: 'UPDATE_SPRINT'; payload: Sprint }
  | { type: 'DELETE_SPRINT'; payload: string }
  | { type: 'SET_ACTIVE_SPRINT'; payload: Sprint | null }
  | { type: 'ADD_TICKET'; payload: Ticket }
  | { type: 'UPDATE_TICKET'; payload: Ticket }
  | { type: 'DELETE_TICKET'; payload: string }
  | { type: 'MOVE_TICKET'; payload: { ticketId: string; status: Ticket['status']; order: number } }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_DASHBOARD' }
  | { type: 'SET_FILTER_TYPE'; payload: string | null };

// --- Reducer (pure) ---
function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_SPRINTS':
      return { ...state, sprints: action.payload };
    case 'ADD_SPRINT':
      return {
        ...state,
        sprints: [...state.sprints, action.payload],
        activeSprint: action.payload,
      };
    case 'UPDATE_SPRINT':
      return {
        ...state,
        sprints: state.sprints.map((s) => (s.id === action.payload.id ? action.payload : s)),
        activeSprint:
          state.activeSprint?.id === action.payload.id ? action.payload : state.activeSprint,
      };
    case 'DELETE_SPRINT': {
      const filtered = state.sprints.filter((s) => s.id !== action.payload);
      return {
        ...state,
        sprints: filtered,
        activeSprint:
          state.activeSprint?.id === action.payload ? (filtered[0] ?? null) : state.activeSprint,
      };
    }
    case 'SET_ACTIVE_SPRINT':
      return { ...state, activeSprint: action.payload };
    case 'ADD_TICKET':
      return {
        ...state,
        sprints: state.sprints.map((s) =>
          s.id === action.payload.sprintId
            ? { ...s, tickets: [...s.tickets, action.payload] }
            : s,
        ),
        activeSprint:
          state.activeSprint?.id === action.payload.sprintId
            ? { ...state.activeSprint, tickets: [...state.activeSprint.tickets, action.payload] }
            : state.activeSprint,
      };
    case 'UPDATE_TICKET':
      return {
        ...state,
        sprints: state.sprints.map((s) => ({
          ...s,
          tickets: s.tickets.map((t) => (t.id === action.payload.id ? action.payload : t)),
        })),
        activeSprint: state.activeSprint
          ? {
              ...state.activeSprint,
              tickets: state.activeSprint.tickets.map((t) =>
                t.id === action.payload.id ? action.payload : t,
              ),
            }
          : null,
      };
    case 'DELETE_TICKET':
      return {
        ...state,
        sprints: state.sprints.map((s) => ({
          ...s,
          tickets: s.tickets.filter((t) => t.id !== action.payload),
        })),
        activeSprint: state.activeSprint
          ? {
              ...state.activeSprint,
              tickets: state.activeSprint.tickets.filter((t) => t.id !== action.payload),
            }
          : null,
      };
    case 'MOVE_TICKET': {
      const { ticketId, status, order } = action.payload;
      const updateTickets = (tickets: Ticket[]) =>
        tickets.map((t) => (t.id === ticketId ? { ...t, status, order } : t));
      return {
        ...state,
        sprints: state.sprints.map((s) => ({ ...s, tickets: updateTickets(s.tickets) })),
        activeSprint: state.activeSprint
          ? { ...state.activeSprint, tickets: updateTickets(state.activeSprint.tickets) }
          : null,
      };
    }
    case 'TOGGLE_THEME': {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.className = newTheme;
      return { ...state, theme: newTheme };
    }
    case 'TOGGLE_DASHBOARD':
      return { ...state, showDashboard: !state.showDashboard };
    case 'SET_FILTER_TYPE':
      return { ...state, filterType: action.payload };
    default:
      return state;
  }
}

// --- Context ---
interface AppContextValue {
  state: AppState;
  loadSprints: () => Promise<void>;
  createSprint: (name: string) => Promise<void>;
  deleteSprint: (id: string) => Promise<void>;
  setActiveSprint: (sprint: Sprint) => void;
  createTicket: (data: Omit<CreateTicketInput, 'sprintId'>) => Promise<void>;
  updateTicket: (id: string, data: UpdateTicketInput) => Promise<void>;
  deleteTicket: (id: string) => Promise<void>;
  moveTicket: (ticketId: string, status: Ticket['status'], order: number) => Promise<void>;
  exportData: () => Promise<void>;
  toggleTheme: () => void;
  toggleDashboard: () => void;
  setFilterType: (type: string | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const loadSprints = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const sprints = await sprintApi.getAll();
      dispatch({ type: 'SET_SPRINTS', payload: sprints });
      if (sprints.length > 0 && !state.activeSprint) {
        dispatch({ type: 'SET_ACTIVE_SPRINT', payload: sprints[0] });
      }
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadSprints();
  }, [loadSprints]);

  const createSprint = async (name: string) => {
    const sprint = await sprintApi.create({ name });
    dispatch({ type: 'ADD_SPRINT', payload: sprint });
  };

  const deleteSprint = async (id: string) => {
    await sprintApi.delete(id);
    dispatch({ type: 'DELETE_SPRINT', payload: id });
  };

  const setActiveSprint = (sprint: Sprint) => {
    dispatch({ type: 'SET_ACTIVE_SPRINT', payload: sprint });
  };

  const createTicket = async (data: Omit<CreateTicketInput, 'sprintId'>) => {
    if (!state.activeSprint) return;
    const ticket = await ticketApi.create({ ...data, sprintId: state.activeSprint.id });
    dispatch({ type: 'ADD_TICKET', payload: ticket });
  };

  const updateTicket = async (id: string, data: UpdateTicketInput) => {
    const ticket = await ticketApi.update(id, data);
    dispatch({ type: 'UPDATE_TICKET', payload: ticket });
  };

  const deleteTicket = async (id: string) => {
    await ticketApi.delete(id);
    dispatch({ type: 'DELETE_TICKET', payload: id });
  };

  const moveTicket = async (ticketId: string, status: Ticket['status'], order: number) => {
    dispatch({ type: 'MOVE_TICKET', payload: { ticketId, status, order } });
    await ticketApi.reorder([{ id: ticketId, status, order }]);
  };

  const exportData = async () => {
    await sprintApi.export();
  };

  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' });
  const toggleDashboard = () => dispatch({ type: 'TOGGLE_DASHBOARD' });
  const setFilterType = (type: string | null) => dispatch({ type: 'SET_FILTER_TYPE', payload: type });

  return (
    <AppContext.Provider
      value={{
        state,
        loadSprints,
        createSprint,
        deleteSprint,
        setActiveSprint,
        createTicket,
        updateTicket,
        deleteTicket,
        moveTicket,
        exportData,
        toggleTheme,
        toggleDashboard,
        setFilterType,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
