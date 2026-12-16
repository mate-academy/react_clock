import React from 'react';

type ClockProps = {
  name: string;
};

type ClockState = {
  time: string;
};

class Clock extends React.Component<ClockProps, ClockState> {
  state: ClockState = {
    time: new Date().toUTCString().slice(-12, -4),
  };

  componentDidMount() {
    window.setInterval(() => {
      const currentTime = new Date().toUTCString().slice(-12, -4);

      this.setState({
        time: currentTime,
      });
      // eslint-disable-next-line no-console
      console.log(currentTime);
    }, 1000);
  }

  componentWillUnmount() {
    if (this.state.time) {
      window.clearInterval(this.state.time);
    }
  }

  componentDidUpdate(prevProps: ClockProps) {
    if (prevProps.name !== this.props.name) {
      // eslint-disable-next-line no-console
      console.warn(`Renamed from ${prevProps.name} to ${this.props.name}`);
    }
  }

  render() {
    return (
      <div>
        {
          <>
            <strong className="Clock__name">{this.props.name}</strong>
            <span className="Clock__time">
              {' time is '} {this.state.time}
            </span>
          </>
        }
      </div>
    );
  }
}

export { Clock };
