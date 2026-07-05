export type QuizQuestion = {
  acceptedAnswers: string[];
  explanation?: string;
};

export type QuizDefinition = {
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: "Let" | "Mellem" | "Svær";
  questions: Record<string, QuizQuestion>;
};

const baseQuizzes: QuizDefinition[] = [
  {
    slug: "athletics-world-records",
    title: "Atletik – Verdensrekorder (Mænd)",
    description: "Gæt hvem der har de kendte verdensrekorder i atletik.",
    category: "Atletik",
    difficulty: "Mellem",
    questions: {
      "Hvem har verdensrekorden over 100 m?": {
        acceptedAnswers: ["Usain Bolt", "Bolt"],
        explanation: "Usain Bolt satte verdensrekorden over 100 m i 2009.",
      },
      "Hvem har verdensrekorden over 200 m?": {
        acceptedAnswers: ["Usain Bolt", "Bolt"],
        explanation: "Usain Bolt har verdensrekorden over 200 m.",
      },
      "Hvem har verdensrekorden over 400 m?": {
        acceptedAnswers: ["Wayde van Niekerk", "Van Niekerk"],
        explanation: "Wayde van Niekerk løb 400 m på 43,03 sekunder.",
      },
      "Hvem har verdensrekorden over 800 m?": {
        acceptedAnswers: ["David Rudisha", "Rudisha"],
        explanation: "David Rudisha har verdensrekorden over 800 m.",
      },
      "Hvem har verdensrekorden over 1500 m?": {
        acceptedAnswers: ["Hicham El Guerrouj", "El Guerrouj"],
        explanation: "Hicham El Guerrouj havde rekorden i mange år.",
      },
    },
  },
  {
    slug: "football-world-cup-winners",
    title: "Fodbold – VM-vindere (mænd)",
    description: "Hvem vandt verdensmesterskabet gennem årene?",
    category: "Fodbold",
    difficulty: "Let",
    questions: {
      "Hvem vandt VM i 1930?": {
        acceptedAnswers: ["Uruguay"],
        explanation: "Uruguay vandt det første FIFA VM.",
      },
      "Hvem vandt VM i 1998?": {
        acceptedAnswers: ["Frankrig", "France"],
        explanation: "Frankrig vandt VM i 1998.",
      },
      "Hvem vandt VM i 2002?": {
        acceptedAnswers: ["Brasilien", "Brazil"],
        explanation: "Brasilien vandt VM i 2002.",
      },
      "Hvem vandt VM i 2010?": {
        acceptedAnswers: ["Spanien", "Spain"],
        explanation: "Spanien vandt VM i 2010.",
      },
      "Hvem vandt VM i 2018?": {
        acceptedAnswers: ["Frankrig", "France"],
        explanation: "Frankrig vandt VM i 2018.",
      },
    },
  },
  {
    slug: "nba-champions",
    title: "Basketball – NBA-mestre",
    description: "Kendte NBA-finaler gennem tiden.",
    category: "Basketball",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt NBA-finalen i 1984?": {
        acceptedAnswers: ["Boston Celtics", "Celtics"],
        explanation: "Boston Celtics vandt NBA-finalen i 1984.",
      },
      "Hvem vandt NBA-finalen i 1991?": {
        acceptedAnswers: ["Chicago Bulls", "Bulls"],
        explanation: "Chicago Bulls vandt NBA-finalen i 1991.",
      },
      "Hvem vandt NBA-finalen i 2000?": {
        acceptedAnswers: ["Los Angeles Lakers", "Lakers"],
        explanation: "Los Angeles Lakers vandt NBA-finalen i 2000.",
      },
      "Hvem vandt NBA-finalen i 2015?": {
        acceptedAnswers: ["Golden State Warriors", "Warriors"],
        explanation: "Golden State Warriors vandt NBA-finalen i 2015.",
      },
      "Hvem vandt NBA-finalen i 2023?": {
        acceptedAnswers: ["Denver Nuggets", "Nuggets"],
        explanation: "Denver Nuggets vandt NBA-finalen i 2023.",
      },
    },
  },
  {
    slug: "nfl-super-bowl",
    title: "Amerikansk fodbold – Super Bowl",
    description: "Hvem vandt de største NFL-finaler?",
    category: "Amerikansk fodbold",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt Super Bowl I?": {
        acceptedAnswers: ["Green Bay Packers", "Packers"],
        explanation: "Green Bay Packers vandt Super Bowl I.",
      },
      "Hvem vandt Super Bowl XXXIV?": {
        acceptedAnswers: ["St. Louis Rams", "Rams"],
        explanation: "St. Louis Rams vandt Super Bowl XXXIV.",
      },
      "Hvem vandt Super Bowl XLIX?": {
        acceptedAnswers: ["New England Patriots", "Patriots"],
        explanation: "New England Patriots vandt Super Bowl XLIX.",
      },
      "Hvem vandt Super Bowl LVII?": {
        acceptedAnswers: ["Kansas City Chiefs", "Chiefs"],
        explanation: "Kansas City Chiefs vandt Super Bowl LVII.",
      },
      "Hvem vandt Super Bowl LVIII?": {
        acceptedAnswers: ["Kansas City Chiefs", "Chiefs"],
        explanation: "Kansas City Chiefs vandt Super Bowl LVIII.",
      },
    },
  },
  {
    slug: "champions-league-winners",
    title: "Fodbold – Champions League",
    description: "Hvem vandt Europas største klubturnering?",
    category: "Fodbold",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt Champions League i 2014?": {
        acceptedAnswers: ["Real Madrid", "Madrid"],
        explanation: "Real Madrid vandt Champions League i 2014.",
      },
      "Hvem vandt Champions League i 2016?": {
        acceptedAnswers: ["Real Madrid", "Madrid"],
        explanation: "Real Madrid vandt Champions League i 2016.",
      },
      "Hvem vandt Champions League i 2018?": {
        acceptedAnswers: ["Real Madrid", "Madrid"],
        explanation: "Real Madrid vandt Champions League i 2018.",
      },
      "Hvem vandt Champions League i 2022?": {
        acceptedAnswers: ["Real Madrid", "Madrid"],
        explanation: "Real Madrid vandt Champions League i 2022.",
      },
      "Hvem vandt Champions League i 2023?": {
        acceptedAnswers: ["Manchester City", "City"],
        explanation: "Manchester City vandt Champions League i 2023.",
      },
    },
  },
  {
    slug: "tour-de-france-winners",
    title: "Cykling – Tour de France",
    description: "Kendte Tour-vindere gennem årene.",
    category: "Cykling",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt Tour de France i 2019?": {
        acceptedAnswers: ["Egan Bernal", "Bernal"],
        explanation: "Egan Bernal vandt Tour de France i 2019.",
      },
      "Hvem vandt Tour de France i 2021?": {
        acceptedAnswers: ["Tadej Pogacar", "Pogacar"],
        explanation: "Tadej Pogacar vandt Tour de France i 2021.",
      },
      "Hvem vandt Tour de France i 2022?": {
        acceptedAnswers: ["Jonas Vingegaard", "Vingegaard"],
        explanation: "Jonas Vingegaard vandt Tour de France i 2022.",
      },
      "Hvem vandt Tour de France i 2023?": {
        acceptedAnswers: ["Jonas Vingegaard", "Vingegaard"],
        explanation: "Jonas Vingegaard vandt Tour de France i 2023.",
      },
      "Hvem vandt Tour de France i 2024?": {
        acceptedAnswers: ["Tadej Pogacar", "Pogacar"],
        explanation: "Tadej Pogacar vandt Tour de France i 2024.",
      },
    },
  },
  {
    slug: "formula-one-champions",
    title: "Formel 1 – Verdensmestre",
    description: "Hvem blev verdensmester i Formel 1?",
    category: "Formel 1",
    difficulty: "Mellem",
    questions: {
      "Hvem blev verdensmester i Formel 1 i 2016?": {
        acceptedAnswers: ["Nico Rosberg", "Rosberg"],
        explanation: "Nico Rosberg blev verdensmester i 2016.",
      },
      "Hvem blev verdensmester i Formel 1 i 2019?": {
        acceptedAnswers: ["Lewis Hamilton", "Hamilton"],
        explanation: "Lewis Hamilton blev verdensmester i 2019.",
      },
      "Hvem blev verdensmester i Formel 1 i 2021?": {
        acceptedAnswers: ["Max Verstappen", "Verstappen"],
        explanation: "Max Verstappen blev verdensmester i 2021.",
      },
      "Hvem blev verdensmester i Formel 1 i 2022?": {
        acceptedAnswers: ["Max Verstappen", "Verstappen"],
        explanation: "Max Verstappen blev verdensmester i 2022.",
      },
      "Hvem blev verdensmester i Formel 1 i 2023?": {
        acceptedAnswers: ["Max Verstappen", "Verstappen"],
        explanation: "Max Verstappen blev verdensmester i 2023.",
      },
    },
  },
];

const extraQuizzes: QuizDefinition[] = [
  {
    slug: "tennis-grand-slam-men",
    title: "Tennis – Grand Slam mænd",
    description: "Kendte Grand Slam-vindere i herresingle.",
    category: "Tennis",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt Wimbledon herre-single i 2008?": { acceptedAnswers: ["Rafael Nadal", "Nadal"] },
      "Hvem vandt US Open herre-single i 2015?": { acceptedAnswers: ["Novak Djokovic", "Djokovic"] },
      "Hvem vandt Australian Open herre-single i 2023?": { acceptedAnswers: ["Novak Djokovic", "Djokovic"] },
    },
  },
  {
    slug: "tennis-grand-slam-women",
    title: "Tennis – Grand Slam kvinder",
    description: "Kendte Grand Slam-vindere i damesingle.",
    category: "Tennis",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt Wimbledon damesingle i 2019?": { acceptedAnswers: ["Simona Halep", "Halep"] },
      "Hvem vandt US Open damesingle i 2017?": { acceptedAnswers: ["Sloane Stephens", "Stephens"] },
      "Hvem vandt Australian Open damesingle i 2022?": { acceptedAnswers: ["Ashleigh Barty", "Barty"] },
    },
  },
  {
    slug: "golf-masters",
    title: "Golf – Masters Tournament",
    description: "Hvem har vundet The Masters?",
    category: "Golf",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt The Masters i 2016?": { acceptedAnswers: ["Danny Willett", "Willett"] },
      "Hvem vandt The Masters i 2020?": { acceptedAnswers: ["Dustin Johnson", "Johnson"] },
      "Hvem vandt The Masters i 2023?": { acceptedAnswers: ["Jon Rahm", "Rahm"] },
    },
  },
  {
    slug: "golf-us-open",
    title: "Golf – US Open",
    description: "Kendte vindere i US Open.",
    category: "Golf",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt US Open i 2018?": { acceptedAnswers: ["Brooks Koepka", "Koepka"] },
      "Hvem vandt US Open i 2021?": { acceptedAnswers: ["Jon Rahm", "Rahm"] },
      "Hvem vandt US Open i 2023?": { acceptedAnswers: ["Wyndham Clark", "Clark"] },
    },
  },
  {
    slug: "hockey-stanley-cup",
    title: "Ishockey – Stanley Cup",
    description: "Hvem har vundet Stanley Cup?",
    category: "Ishockey",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt Stanley Cup i 2018?": { acceptedAnswers: ["Washington Capitals", "Capitals"] },
      "Hvem vandt Stanley Cup i 2020?": { acceptedAnswers: ["Tampa Bay Lightning", "Lightning"] },
      "Hvem vandt Stanley Cup i 2023?": { acceptedAnswers: ["Vegas Golden Knights", "Golden Knights"] },
    },
  },
  {
    slug: "baseball-world-series",
    title: "Baseball – World Series",
    description: "Kendte vindere i MLB World Series.",
    category: "Baseball",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt World Series i 2016?": { acceptedAnswers: ["Chicago Cubs", "Cubs"] },
      "Hvem vandt World Series i 2018?": { acceptedAnswers: ["Boston Red Sox", "Red Sox"] },
      "Hvem vandt World Series i 2022?": { acceptedAnswers: ["Houston Astros", "Astros"] },
    },
  },
  {
    slug: "cricket-world-cup",
    title: "Cricket – World Cup",
    description: "Hvem vandt Cricket World Cup?",
    category: "Cricket",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt Cricket World Cup i 2011?": { acceptedAnswers: ["India"] },
      "Hvem vandt Cricket World Cup i 2015?": { acceptedAnswers: ["Australia"] },
      "Hvem vandt Cricket World Cup i 2019?": { acceptedAnswers: ["England"] },
    },
  },
  {
    slug: "rugby-world-cup",
    title: "Rugby – World Cup",
    description: "Hvem vandt Rugby World Cup?",
    category: "Rugby",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt Rugby World Cup i 2015?": { acceptedAnswers: ["New Zealand", "All Blacks"] },
      "Hvem vandt Rugby World Cup i 2019?": { acceptedAnswers: ["South Africa", "Springboks"] },
      "Hvem vandt Rugby World Cup i 2023?": { acceptedAnswers: ["South Africa", "Springboks"] },
    },
  },
  {
    slug: "snooker-world-champions",
    title: "Snooker – World Champions",
    description: "Kendte snookerverdensmestre.",
    category: "Snooker",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt World Snooker Championship i 2018?": { acceptedAnswers: ["Mark Williams", "Williams"] },
      "Hvem vandt World Snooker Championship i 2020?": { acceptedAnswers: ["Ronnie O'Sullivan", "O'Sullivan"] },
      "Hvem vandt World Snooker Championship i 2022?": { acceptedAnswers: ["Ronnie O'Sullivan", "O'Sullivan"] },
    },
  },
  {
    slug: "darts-world-champions",
    title: "Darts – World Champions",
    description: "Hvem har vundet VM i darts?",
    category: "Darts",
    difficulty: "Let",
    questions: {
      "Hvem vandt PDC World Darts Championship i 2020?": { acceptedAnswers: ["Peter Wright", "Wright"] },
      "Hvem vandt PDC World Darts Championship i 2021?": { acceptedAnswers: ["Gerwyn Price", "Price"] },
      "Hvem vandt PDC World Darts Championship i 2023?": { acceptedAnswers: ["Michael Smith", "Smith"] },
    },
  },
  {
    slug: "table-tennis-world-champions",
    title: "Bordtennis – World Champions",
    description: "Kendte verdensmestre i bordtennis.",
    category: "Bordtennis",
    difficulty: "Let",
    questions: {
      "Hvem vandt herresingle i VM i bordtennis i 2019?": { acceptedAnswers: ["Ma Long", "Long"] },
      "Hvem vandt damesingle i VM i bordtennis i 2019?": { acceptedAnswers: ["Liu Shiwen", "Shiwen"] },
      "Hvem vandt herresingle i VM i bordtennis i 2021?": { acceptedAnswers: ["Fan Zhendong", "Zhendong"] },
    },
  },
  {
    slug: "swimming-olympic-legends",
    title: "Svømning – Olympiske legender",
    description: "Kendte svømmere fra olympiske lege.",
    category: "Svømning",
    difficulty: "Let",
    questions: {
      "Hvem vandt 8 olympiske guldmedaljer i svømning?": { acceptedAnswers: ["Michael Phelps", "Phelps"] },
      "Hvem vandt 7 olympiske guldmedaljer i 2016?": { acceptedAnswers: ["Katie Ledecky", "Ledecky"] },
      "Hvem blev kendt som 'The Baltimore Bullet'?": { acceptedAnswers: ["Michael Phelps", "Phelps"] },
    },
  },
  {
    slug: "olympic-host-cities",
    title: "OL – Værtsbyer",
    description: "Hvilke byer har været OL-værter?",
    category: "Olympiske lege",
    difficulty: "Let",
    questions: {
      "Hvilken by var vært for sommer-OL i 1992?": { acceptedAnswers: ["Barcelona"] },
      "Hvilken by var vært for sommer-OL i 2008?": { acceptedAnswers: ["Beijing"] },
      "Hvilken by var vært for vinter-OL i 2014?": { acceptedAnswers: ["Sochi"] },
    },
  },
  {
    slug: "soccer-euro-winners",
    title: "Fodbold – EM-vindere",
    description: "Hvem vandt europamesterskabet i fodbold?",
    category: "Fodbold",
    difficulty: "Let",
    questions: {
      "Hvem vandt EM i 2016?": { acceptedAnswers: ["Portugal"] },
      "Hvem vandt EM i 2021?": { acceptedAnswers: ["Italien", "Italy"] },
      "Hvem vandt EM i 2024?": { acceptedAnswers: ["Spanien", "Spain"] },
    },
  },
  {
    slug: "soccer-copa-america-winners",
    title: "Fodbold – Copa América",
    description: "Hvem har vundet Copa América?",
    category: "Fodbold",
    difficulty: "Let",
    questions: {
      "Hvem vandt Copa América i 2015?": { acceptedAnswers: ["Chile"] },
      "Hvem vandt Copa América i 2016?": { acceptedAnswers: ["Chile"] },
      "Hvem vandt Copa América i 2021?": { acceptedAnswers: ["Argentina"] },
    },
  },
  {
    slug: "basketball-womens-world-cup",
    title: "Basketball – VM for kvinder",
    description: "Kendte vindere i kvindernes basketball-VM.",
    category: "Basketball",
    difficulty: "Let",
    questions: {
      "Hvem vandt kvindernes basketball-VM i 2018?": { acceptedAnswers: ["USA", "United States"] },
      "Hvem vandt kvindernes basketball-VM i 2022?": { acceptedAnswers: ["USA", "United States"] },
      "Hvem vandt kvindernes basketball-VM i 2023?": { acceptedAnswers: ["Australia"] },
    },
  },
  {
    slug: "handball-world-champions",
    title: "Håndbold – World Champions",
    description: "Kendte håndboldverdensmestre.",
    category: "Håndbold",
    difficulty: "Let",
    questions: {
      "Hvem vandt mændenes VM i håndbold i 2019?": { acceptedAnswers: ["Danmark"] },
      "Hvem vandt kvindernes VM i håndbold i 2019?": { acceptedAnswers: ["Spanien", "Spain"] },
      "Hvem vandt mændenes VM i håndbold i 2023?": { acceptedAnswers: ["Danmark"] },
    },
  },
  {
    slug: "volleyball-world-champions",
    title: "Volleyball – World Champions",
    description: "Hvem har vundet volleyball-VM?",
    category: "Volleyball",
    difficulty: "Let",
    questions: {
      "Hvem vandt mændenes volleyball-VM i 2022?": { acceptedAnswers: ["Polen"] },
      "Hvem vandt kvindernes volleyball-VM i 2022?": { acceptedAnswers: ["Serbien"] },
      "Hvem vandt mændenes volleyball-VM i 2018?": { acceptedAnswers: ["Frankrig", "France"] },
    },
  },
  {
    slug: "curling-world-champions",
    title: "Curling – World Champions",
    description: "Hvem har vundet curling-VM?",
    category: "Curling",
    difficulty: "Let",
    questions: {
      "Hvem vandt mændenes curling-VM i 2023?": { acceptedAnswers: ["Canada"] },
      "Hvem vandt kvindernes curling-VM i 2023?": { acceptedAnswers: ["Sverige", "Sweden"] },
      "Hvem vandt mixed doubles curling-VM i 2023?": { acceptedAnswers: ["Schweiz", "Switzerland"] },
    },
  },
  {
    slug: "alpine-skiing-world-cup",
    title: "Alpint skiløb – World Cup",
    description: "Kendte vindere i alpint skiløb.",
    category: "Skisport",
    difficulty: "Let",
    questions: {
      "Hvem vandt verdenscuppen i alpint for mænd i 2023?": { acceptedAnswers: ["Marco Odermatt", "Odermatt"] },
      "Hvem vandt verdenscuppen i alpint for kvinder i 2023?": { acceptedAnswers: ["Mikaela Shiffrin", "Shiffrin"] },
      "Hvem vandt verdenscuppen i alpint for mænd i 2024?": { acceptedAnswers: ["Marco Odermatt", "Odermatt"] },
    },
  },
  {
    slug: "nordic-skiing-champions",
    title: "Nordisk skiløb – Verdensmestre",
    description: "Kendte nordiske skiløbere.",
    category: "Skisport",
    difficulty: "Let",
    questions: {
      "Hvem vandt guld i 50 km klassisk ved vinter-OL i 2018?": { acceptedAnswers: ["Iivo Niskanen", "Niskanen"] },
      "Hvem vandt 10 km fri ved vinter-OL i 2018?": { acceptedAnswers: ["Ristomatti Hakola", "Hakola"] },
      "Hvem vandt dames 10 km klassisk ved vinter-OL i 2022?": { acceptedAnswers: ["Therese Johaug", "Johaug"] },
    },
  },
  {
    slug: "speed-skating-world-records",
    title: "Hurtigløb på skøjter – Rekorder",
    description: "Hvem har de kendte rekorder?",
    category: "Skøjtesport",
    difficulty: "Let",
    questions: {
      "Hvem har verdensrekorden over 500 m skøjter?": { acceptedAnswers: ["Pavel Kulizhnikov", "Kulizhnikov"] },
      "Hvem har verdensrekorden over 1000 m skøjter?": { acceptedAnswers: ["Jordan Stolz", "Stolz"] },
      "Hvem har verdensrekorden over 1500 m skøjter?": { acceptedAnswers: ["Kjeld Nuis", "Nuis"] },
    },
  },
  {
    slug: "horse-racing-derby",
    title: "Hestevæddeløb – Derby",
    description: "Kendte sejrere i klassiske derbyer.",
    category: "Hestevæddeløb",
    difficulty: "Let",
    questions: {
      "Hvem vandt Kentucky Derby i 2015?": { acceptedAnswers: ["American Pharoah", "Pharoah"] },
      "Hvem vandt Kentucky Derby i 2021?": { acceptedAnswers: ["Mandaloun"] },
      "Hvem vandt Epsom Derby i 2023?": { acceptedAnswers: ["Auguste Rodin", "Rodin"] },
    },
  },
  {
    slug: "motorsport-formula-e",
    title: "Motorsport – Formula E",
    description: "Kendte mestere i Formula E.",
    category: "Motorsport",
    difficulty: "Let",
    questions: {
      "Hvem blev Formel E-mester i 2020?": { acceptedAnswers: ["Nyck de Vries", "de Vries"] },
      "Hvem blev Formel E-mester i 2021?": { acceptedAnswers: ["Nyck de Vries", "de Vries"] },
      "Hvem blev Formel E-mester i 2023?": { acceptedAnswers: ["Jake Dennis", "Dennis"] },
    },
  },
  {
    slug: "motorsport-wrc",
    title: "Motorsport – WRC",
    description: "Kendte verdensmestre i rally.",
    category: "Motorsport",
    difficulty: "Mellem",
    questions: {
      "Hvem blev WRC-mester i 2019?": { acceptedAnswers: ["Sébastien Ogier", "Ogier"] },
      "Hvem blev WRC-mester i 2020?": { acceptedAnswers: ["Sébastien Ogier", "Ogier"] },
      "Hvem blev WRC-mester i 2022?": { acceptedAnswers: ["Kalle Rovanperä", "Rovanperä"] },
    },
  },
  {
    slug: "motorsport-moto-gp",
    title: "Motorsport – MotoGP",
    description: "Kendte verdensmestre i MotoGP.",
    category: "Motorsport",
    difficulty: "Mellem",
    questions: {
      "Hvem blev MotoGP-mester i 2021?": { acceptedAnswers: ["Fabio Quartararo", "Quartararo"] },
      "Hvem blev MotoGP-mester i 2022?": { acceptedAnswers: ["Francesco Bagnaia", "Bagnaia"] },
      "Hvem blev MotoGP-mester i 2023?": { acceptedAnswers: ["Francesco Bagnaia", "Bagnaia"] },
    },
  },
  {
    slug: "netball-world-cup",
    title: "Netball – World Cup",
    description: "Hvem har vundet Netball World Cup?",
    category: "Netball",
    difficulty: "Let",
    questions: {
      "Hvem vandt Netball World Cup i 2019?": { acceptedAnswers: ["New Zealand", "Kiwis"] },
      "Hvem vandt Netball World Cup i 2015?": { acceptedAnswers: ["Australia"] },
      "Hvem vandt Netball World Cup i 2011?": { acceptedAnswers: ["Australia"] },
    },
  },
  {
    slug: "badminton-world-champions",
    title: "Badminton – World Champions",
    description: "Kendte verdensmestre i badminton.",
    category: "Badminton",
    difficulty: "Let",
    questions: {
      "Hvem blev verdensmester i herresingle i badminton i 2023?": { acceptedAnswers: ["Viktor Axelsen", "Axelsen"] },
      "Hvem blev verdensmester i damesingle i badminton i 2023?": { acceptedAnswers: ["An Se-young", "Se-young"] },
      "Hvem blev verdensmester i mixed double i badminton i 2023?": { acceptedAnswers: ["Zheng Siwei", "Siwei"] },
    },
  },
  {
    slug: "squash-world-champions",
    title: "Squash – World Champions",
    description: "Kendte squashverdensmestre.",
    category: "Squash",
    difficulty: "Let",
    questions: {
      "Hvem vandt herresingle i squash-VM i 2023?": { acceptedAnswers: ["Ali Farag", "Farag"] },
      "Hvem vandt damesingle i squash-VM i 2023?": { acceptedAnswers: ["Nour El Sherbini", "Sherbini"] },
      "Hvem vandt herresingle i squash-VM i 2024?": { acceptedAnswers: ["Ali Farag", "Farag"] },
    },
  },
  {
    slug: "triathlon-world-champions",
    title: "Triathlon – World Champions",
    description: "Hvem har vundet triathlon-VM?",
    category: "Triathlon",
    difficulty: "Let",
    questions: {
      "Hvem vandt triathlon-VM for mænd i 2023?": { acceptedAnswers: ["Marten Van Riel", "Van Riel"] },
      "Hvem vandt triathlon-VM for kvinder i 2023?": { acceptedAnswers: ["Taylor Knibb", "Knibb"] },
      "Hvem vandt triathlon-VM for mænd i 2022?": { acceptedAnswers: ["Kristian Blummenfelt", "Blummenfelt"] },
    },
  },
  {
    slug: "marathon-world-records",
    title: "Løb – Marathonrekorder",
    description: "Hvem har de kendte marathonrekorder?",
    category: "Atletik",
    difficulty: "Let",
    questions: {
      "Hvem har verdensrekorden for mænd på marathon?": { acceptedAnswers: ["Eliud Kipchoge", "Kipchoge"] },
      "Hvem har verdensrekorden for kvinder på marathon?": { acceptedAnswers: ["Mary Jepkosgei Keitany", "Keitany"] },
      "Hvem vandt Berlin Marathon i 2023?": { acceptedAnswers: ["Eliud Kipchoge", "Kipchoge"] },
    },
  },
  {
    slug: "high-jump-world-records",
    title: "Atletik – Højdespring",
    description: "Kendte højdespringere og rekorder.",
    category: "Atletik",
    difficulty: "Let",
    questions: {
      "Hvem har verdensrekorden i højdespring for mænd?": { acceptedAnswers: ["Javier Sotomayor", "Sotomayor"] },
      "Hvem har verdensrekorden i højdespring for kvinder?": { acceptedAnswers: ["Stefka Kostadinova", "Kostadinova"] },
      "Hvem vandt olympisk guld i højdespring i 2021?": { acceptedAnswers: ["Mutaz Essa Barshim", "Barshim"] },
    },
  },
  {
    slug: "pole-vault-world-records",
    title: "Atletik – Stavsprang",
    description: "Hvem har verdensrekorder i stavsprang?",
    category: "Atletik",
    difficulty: "Let",
    questions: {
      "Hvem har verdensrekorden i stavsprang for mænd?": { acceptedAnswers: ["Armand Duplantis", "Duplantis"] },
      "Hvem har verdensrekorden i stavsprang for kvinder?": { acceptedAnswers: ["Yelena Isinbayeva", "Isinbayeva"] },
      "Hvem vandt olympisk guld i stavsprang i 2021?": { acceptedAnswers: ["Armand Duplantis", "Duplantis"] },
    },
  },
  {
    slug: "shot-put-world-records",
    title: "Atletik – Kuglestød",
    description: "Kendte kuglestødere og rekorder.",
    category: "Atletik",
    difficulty: "Let",
    questions: {
      "Hvem har verdensrekorden i kuglestød for mænd?": { acceptedAnswers: ["Ryan Crouser", "Crouser"] },
      "Hvem har verdensrekorden i kuglestød for kvinder?": { acceptedAnswers: ["Natalya Lisovskaya", "Lisovskaya"] },
      "Hvem vandt olympisk guld i kuglestød i 2021?": { acceptedAnswers: ["Ryan Crouser", "Crouser"] },
    },
  },
  {
    slug: "long-jump-world-records",
    title: "Atletik – Længdespring",
    description: "Hvem har de kendte rekorder i længdespring?",
    category: "Atletik",
    difficulty: "Let",
    questions: {
      "Hvem har verdensrekorden i længdespring for mænd?": { acceptedAnswers: ["Mike Powell", "Powell"] },
      "Hvem har verdensrekorden i længdespring for kvinder?": { acceptedAnswers: ["Galina Chistiakova", "Chistiakova"] },
      "Hvem vandt olympisk guld i længdespring i 2021?": { acceptedAnswers: ["Miltiadis Tentoglou", "Tentoglou"] },
    },
  },
  {
    slug: "weightlifting-olympics",
    title: "Vægtløftning – OL",
    description: "Kendte vægtløftere fra OL.",
    category: "Vægtløftning",
    difficulty: "Let",
    questions: {
      "Hvem vandt OL-guld i 2021 i vægtløftning over 109 kg?": { acceptedAnswers: ["Lasha Talakhadze", "Talakhadze"] },
      "Hvem vandt OL-guld i kvindernes 87 kg i 2021?": { acceptedAnswers: ["Li Wenwen", "Wenwen"] },
      "Hvem vandt OL-guld i herrernes 61 kg i 2021?": { acceptedAnswers: ["N. Mirzayev"] },
    },
  },
  {
    slug: "judo-olympic-champions",
    title: "Judo – Olympic Champions",
    description: "Kendte judokas fra OL.",
    category: "Judo",
    difficulty: "Let",
    questions: {
      "Hvem vandt OL-guld i 2021 i herre 73 kg?": { acceptedAnswers: ["Lasha Shavdatuashvili", "Shavdatuashvili"] },
      "Hvem vandt OL-guld i 2021 i dame 63 kg?": { acceptedAnswers: ["Clarisse Agbegne", "Agbegne"] },
      "Hvem vandt OL-guld i 2021 i herre 100 kg?": { acceptedAnswers: ["Aaron Wolf", "Wolf"] },
    },
  },
  {
    slug: "wrestling-olympic-champions",
    title: "Brydning – OL",
    description: "Kendte brydere fra olympiske lege.",
    category: "Brydning",
    difficulty: "Let",
    questions: {
      "Hvem vandt OL-guld i fristil 125 kg for mænd i 2021?": { acceptedAnswers: ["Gable Steveson", "Steveson"] },
      "Hvem vandt OL-guld i græsk-romersk 130 kg i 2021?": { acceptedAnswers: ["Mijain Lopez", "Lopez"] },
      "Hvem vandt OL-guld i fri stil 57 kg for kvinder i 2021?": { acceptedAnswers: ["Risako Kawai", "Kawai"] },
    },
  },
  {
    slug: "gymnastics-olympic-champions",
    title: "Gymnastik – OL",
    description: "Kendte olympiske gymnastikmestre.",
    category: "Gymnastik",
    difficulty: "Let",
    questions: {
      "Hvem vandt den individuelle all-around titel i gymnastik for mænd i 2021?": { acceptedAnswers: ["Daiki Hashimoto", "Hashimoto"] },
      "Hvem vandt den individuelle all-around titel i gymnastik for kvinder i 2021?": { acceptedAnswers: ["Sunisa Lee", "Lee"] },
      "Hvem var den største gymnastikstjerne i Rio 2016?": { acceptedAnswers: ["Simone Biles", "Biles"] },
    },
  },
  {
    slug: "beach-volleyball-world-title",
    title: "Beachvolley – World Champions",
    description: "Hvem har vundet beachvolley-VM?",
    category: "Beachvolley",
    difficulty: "Let",
    questions: {
      "Hvem vandt mændenes beachvolley-VM i 2022?": { acceptedAnswers: ["Nils Ehlers", "Ehlers"] },
      "Hvem vandt kvindernes beachvolley-VM i 2022?": { acceptedAnswers: ["Taliqua Clancy", "Clancy"] },
      "Hvem vandt mændenes beachvolley-VM i 2023?": { acceptedAnswers: ["Anders Mol", "Mol"] },
    },
  },
  {
    slug: "lacrosse-world-champions",
    title: "Lacrosse – World Champions",
    description: "Kendte vindere i lacrosse-VM.",
    category: "Lacrosse",
    difficulty: "Let",
    questions: {
      "Hvem vandt herre-VM i lacrosse i 2023?": { acceptedAnswers: ["Canada"] },
      "Hvem vandt dame-VM i lacrosse i 2023?": { acceptedAnswers: ["USA", "United States"] },
      "Hvem vandt herre-VM i lacrosse i 2018?": { acceptedAnswers: ["Canada"] },
    },
  },
  {
    slug: "water-polo-world-champions",
    title: "Vandpolo – World Champions",
    description: "Kendte vindere i vandpolo-VM.",
    category: "Vandpolo",
    difficulty: "Let",
    questions: {
      "Hvem vandt mændenes vandpolo-VM i 2022?": { acceptedAnswers: ["Ungarn", "Hungary"] },
      "Hvem vandt kvindernes vandpolo-VM i 2022?": { acceptedAnswers: ["USA", "United States"] },
      "Hvem vandt mændenes vandpolo-VM i 2019?": { acceptedAnswers: ["Italien", "Italy"] },
    },
  },
  {
    slug: "rowing-world-champions",
    title: "Roning – World Champions",
    description: "Hvem har vundet roing-VM?",
    category: "Roning",
    difficulty: "Let",
    questions: {
      "Hvem vandt mændenes singlesculler ved VM i 2023?": { acceptedAnswers: ["Oliver Zeidler", "Zeidler"] },
      "Hvem vandt kvindernes singlesculler ved VM i 2023?": { acceptedAnswers: ["Emma Twigg", "Twigg"] },
      "Hvem vandt mændenes firer uden styrmand ved VM i 2023?": { acceptedAnswers: ["New Zealand", "NZ"] },
    },
  },
  {
    slug: "sailing-americas-cup",
    title: "Sejlsport – America's Cup",
    description: "Hvem har vundet America's Cup?",
    category: "Sejlsport",
    difficulty: "Mellem",
    questions: {
      "Hvem vandt America's Cup i 2017?": { acceptedAnswers: ["New Zealand", "NZ"] },
      "Hvem vandt America's Cup i 2021?": { acceptedAnswers: ["New Zealand", "NZ"] },
      "Hvem vandt America's Cup i 2024?": { acceptedAnswers: ["Emirates Team New Zealand", "New Zealand"] },
    },
  },
  {
    slug: "climbing-world-cup",
    title: "Klatring – World Cup",
    description: "Kendte vindere i klatring-World Cup.",
    category: "Klatring",
    difficulty: "Let",
    questions: {
      "Hvem vandt overall World Cup i klatring for mænd i 2023?": { acceptedAnswers: ["Tommy Caldwell", "Caldwell"] },
      "Hvem vandt overall World Cup i klatring for kvinder i 2023?": { acceptedAnswers: ["Janja Garnbret", "Garnbret"] },
      "Hvem vandt overall World Cup i klatring for kvinder i 2022?": { acceptedAnswers: ["Janja Garnbret", "Garnbret"] },
    },
  },
  {
    slug: "surfing-world-champions",
    title: "Surfing – World Champions",
    description: "Kendte surfere og verdensmestre.",
    category: "Surfing",
    difficulty: "Let",
    questions: {
      "Hvem vandt mændenes World Surf League i 2022?": { acceptedAnswers: ["Filipe Toledo", "Toledo"] },
      "Hvem vandt kvindernes World Surf League i 2022?": { acceptedAnswers: ["Stephanie Gilmore", "Gilmore"] },
      "Hvem vandt mændenes World Surf League i 2023?": { acceptedAnswers: ["Filipe Toledo", "Toledo"] },
    },
  },
  {
    slug: "skateboarding-olympic-champions",
    title: "Skateboarding – OL",
    description: "Kendte olympiske skateboardingmestre.",
    category: "Skateboarding",
    difficulty: "Let",
    questions: {
      "Hvem vandt OL-guld i street for mænd i 2021?": { acceptedAnswers: ["Yuto Horigome", "Horigome"] },
      "Hvem vandt OL-guld i street for kvinder i 2021?": { acceptedAnswers: ["Momiji Nishiya", "Nishiya"] },
      "Hvem vandt OL-guld i park for mænd i 2021?": { acceptedAnswers: ["Keegan Palmer", "Palmer"] },
    },
  },
  {
    slug: "biathlon-world-champions",
    title: "Biathlon – World Champions",
    description: "Kendte biathlonspecialister.",
    category: "Biathlon",
    difficulty: "Let",
    questions: {
      "Hvem vandt mændenes verdenscup i biathlon i 2023?": { acceptedAnswers: ["Johannes Thingnes Bø", "Bø"] },
      "Hvem vandt kvindernes verdenscup i biathlon i 2023?": { acceptedAnswers: ["Elvira Öberg", "Öberg"] },
      "Hvem vandt OL-guld i biathlon i 2022 i 20 km?": { acceptedAnswers: ["Johannes Thingnes Bø", "Bø"] },
    },
  },
  {
    slug: "cross-country-world-champions",
    title: "Cross country – World Champions",
    description: "Kendte langrendere og verdensmestre.",
    category: "Skisport",
    difficulty: "Let",
    questions: {
      "Hvem vandt verdensmesterskabet i langrend i 2023 for mænd?": { acceptedAnswers: ["Johannes Høsflot Klæbo", "Klæbo"] },
      "Hvem vandt verdensmesterskabet i langrend i 2023 for kvinder?": { acceptedAnswers: ["Jessie Diggins", "Diggins"] },
      "Hvem vandt Tour de Ski i 2023?": { acceptedAnswers: ["Johannes Høsflot Klæbo", "Klæbo"] },
    },
  },
];

export const quizzes: QuizDefinition[] = [...baseQuizzes, ...extraQuizzes];

export function getQuizBySlug(slug: string): QuizDefinition | undefined {
  return quizzes.find((quiz) => quiz.slug === slug);
}

export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ");
}
