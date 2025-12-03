import { ActionTypes } from '../constants/actionTypes';

// État initial
const initialState = {
  tasks: [],
  filter: 'ALL' // ALL, DONE, NOT_DONE
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case ActionTypes.LOAD_TASKS:
      return {
        ...state,
        tasks: action.payload
      };

    case ActionTypes.ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    case ActionTypes.TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload 
            ? { ...task, isDone: !task.isDone }
            : task
        )
      };

    case ActionTypes.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };

    case ActionTypes.EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, description: action.payload.description }
            : task
        )
      };

    case ActionTypes.SET_FILTER:
      return {
        ...state,
        filter: action.payload
      };

    case ActionTypes.CLEAR_COMPLETED:
      return {
        ...state,
        tasks: state.tasks.filter(task => !task.isDone)
      };

    default:
      return state;
  }
};

export default taskReducer;