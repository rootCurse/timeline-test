import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/main.scss';
import TimelineBlock from './components/TimelineBlock';

const sampleData = [
  { startYear: 1999, endYear: 2003, theme: "test", events: [
      {year: 1999, text: '13 сентября — частное солнечное затмение, видимое в Южной Африке и части Антарктиды'},
      {year: 2000, text: 'Описание события 1999-2'}
    ]},
  { startYear: 2004, endYear: 2009, theme: "test", events: [
      {year: 2004, text: 'Описание 2004-1'},
      {year: 2005, text: 'Описание 2004-2'},
      {year: 2006, text: 'Описание 2004-3'},
      {year: 2007, text: 'Описание события 1999-2'}
    ]},
  { startYear: 2010, endYear: 2013, theme: "test", events: [{year: 2011, text: '...' } ,{year: 2011, text: '...' }]},
  { startYear: 2014, endYear: 2016, theme: "test", events: [{year: 2015, text: '...' }]},
  { startYear: 2017, endYear: 2019, theme: "test", events: [{year: 2018, text: '...' }]},
  { startYear: 2020, endYear: 2025, theme: "test", events: [{year: 2021, text: '...' }]}
];

const App = () => (
  <div style={{paddingLeft: 320, paddingRight: 160}}>
    <TimelineBlock segments={sampleData} />
  </div>
);

createRoot(document.getElementById('root')!).render(<App />);
