import React from 'react';
import './App.scss';
import { Clock } from './component/Clock';

function getRandomName(): string {
  const value = Date.now().toString().slice(-4);

  return `Clock-${value}`;
}

type AppState = {
  hasClock: boolean;
  clockName: string;
};

class App extends React.Component<{}, AppState> {
  nameTimerId: number | undefined;

  state: AppState = {
    hasClock: true,
    clockName: 'Clock-0',
  };

  componentDidMount() {
    document.addEventListener('contextmenu', (event: MouseEvent) => {
      event.preventDefault(); // not to show the context menu

      this.setState(() => ({
        hasClock: false,
      }));
    });

    document.addEventListener('click', () => {
      this.setState(() => ({
        hasClock: true,
      }));
    });

    this.nameTimerId = window.setInterval(() => {
      this.setState({
        clockName: getRandomName(),
      });
    }, 3300);
  }

  componentWillUnmount() {
    if (this.nameTimerId) {
      window.clearInterval(this.nameTimerId);
    }
  }

  render() {
    return (
      <main>
        {this.state.hasClock && <Clock name={this.state.clockName} />}
      </main>
    );
  }
}

export default App;
