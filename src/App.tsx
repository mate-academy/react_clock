import React from 'react';
import './App.scss';
import { Clock } from './components/Clock';

function getRandomName(): string {
  const value = Date.now().toString().slice(-4);

  return `Clock-${value}`;
}

type State = {
  hasClock: boolean;
  clockName: string;
}

type HandleRightClick = (event: MouseEvent) => void;
type HandleLeftClick = () => void;

export class App extends React.Component<{}, State> {
  state: Readonly<State> = {
    clockName: 'Clock-0',
    hasClock: true,
  }
  
  timerId = 0;

  handleRightClick: HandleRightClick = (event) => {
    event.preventDefault();

    this.setState({ hasClock: false }); 
  }

  handleLeftClick: HandleLeftClick = () => {
    this.setState({ hasClock: true });
  }

  // This code starts a timer
  componentDidMount(): void {
    this.timerId = window.setInterval(() => {
      this.setState({ clockName: getRandomName() });
    }, 3300);

    document.addEventListener('contextmenu', this.handleRightClick);
    document.addEventListener('click', this.handleLeftClick);
  }

  // this code stops the timer
 componentWillUnmount(): void {
    window.clearInterval(this.timerId);
    document.removeEventListener('contextmenu', this.handleRightClick);
    document.removeEventListener('click', this.handleLeftClick);
 }

  render() {
    const { clockName, hasClock } = this.state;
    return ( 
      <div className="App">
        <h1>React clock</h1>

        {hasClock && <Clock name={clockName} />}
      </div>
    )
  };
};
