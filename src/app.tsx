import React, { Component } from 'react';

interface Person {
  fullName: string;
  bio: string;
  imgSrc: string;
  profession: string;
}

interface AppState {
  person: Person;
  shows: boolean;
  elapsedTime: number;
}

export default class App extends Component<{}, AppState> {
  private intervalId: number | null = null;

  constructor(props: {}) {
    super(props);
    this.state = {
      person: {
        fullName: "Adem Boulares",
        bio: "Passionate about innovation and technology, dedicated to creating meaningful solutions that make a difference in people's lives.",
        imgSrc: "https://images.unsplash.com/photo-1523295069122-73503b6612a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbm9ueW1vdXMlMjBtYW4lMjBzaWxob3VldHRlfGVufDF8fHx8MTc3MTQyNjk1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        profession: "Software Engineer"
      },
      shows: false,
      elapsedTime: 0
    };
  }

  componentDidMount() {
    // Start interval to track elapsed time since mount
    this.intervalId = window.setInterval(() => {
      this.setState(prevState => ({
        elapsedTime: prevState.elapsedTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear interval when component unmounts
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
    }
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  render() {
    const { person, shows, elapsedTime } = this.state;

    return (
      <div className="size-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Profile Viewer</h1>
            <div className="text-sm text-gray-600 bg-gray-100 px-4 py-2 rounded-full">
              Time since mount: {this.formatTime(elapsedTime)}
            </div>
          </div>

          <button
            onClick={this.toggleShow}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 mb-6"
          >
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <div className="animate-fadeIn">
              <div className="flex flex-col items-center text-center">
                <img
                  src={person.imgSrc}
                  alt={person.fullName}
                  className="w-48 h-48 rounded-full object-cover shadow-lg mb-6"
                />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {person.fullName}
                </h2>
                <p className="text-lg text-indigo-600 font-medium mb-4">
                  {person.profession}
                </p>
                <p className="text-gray-600 leading-relaxed max-w-lg">
                  {person.bio}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}