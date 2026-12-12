import React from 'react';
import './App.scss';
import { Clock } from './components';

type State = {
  hasClock: boolean;
  clockName: string;
};

function getRandomName(): string {
  const value = Date.now().toString().slice(-4);

  return `Clock-${value}`;
}

export class App extends React.Component<{}, State> {
  timerId = 0;

  state = {
    clockName: 'Clock-0',
    hasClock: true,
  };

  enableClock = () => {
    this.setState({ hasClock: true });
  };

  disableClock = (event: MouseEvent) => {
    event?.preventDefault();
    this.setState({ hasClock: false });
  };

  componentDidMount(): void {
    document.addEventListener('contextmenu', e => this.disableClock(e));
    document.addEventListener('click', this.enableClock);

    this.timerId = window.setInterval(() => {
      this.setState({
        clockName: getRandomName(),
        // eslint-disable-next-line no-console
      });
    }, 3300);
  }

  componentWillUnmount(): void {
    document.removeEventListener('contextmenu', e => this.disableClock(e));
    document.removeEventListener('click', this.enableClock);

    window.clearInterval(this.timerId);
  }

  render() {
    return (
      <div className="App">
        <h1>React clock</h1>
        {this.state.hasClock && <Clock name={this.state.clockName} />}
      </div>
    );
  }
}
