import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

const AppContext = createContext();

export function AppProvider({ children }) {

  const [uploadedImage, setUploadedImage] = useState(null);

  const [predictionResult, setPredictionResult] = useState(null);

  const [notifications, setNotifications] = useState(() => {
    const saved =
      localStorage.getItem("notifications");

    return saved
      ? JSON.parse(saved)
      : [];
  });

const defaultUsers = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@deepagro.com",
    role: "Admin"
  },
  {
    id: 2,
    name: "Researcher",
    email: "research@deepagro.com",
    role: "Researcher"
  },
  {
    id: 3,
    name: "Field Officer",
    email: "field@deepagro.com",
    role: "Field Staff"
  },
  {
    id: 4,
    name: "Data Analyst",
    email: "analyst@deepagro.com",
    role: "Analyst"
  }
];
const defaultDatasets = [
  {
    id: 1,
    name: "Corn Training Dataset",
    type: "Training",
    images: 2500,
    status: "Active"
  },
  {
    id: 2,
    name: "Corn Validation Dataset",
    type: "Validation",
    images: 600,
    status: "Active"
  },
  {
    id: 3,
    name: "Corn Testing Dataset",
    type: "Testing",
    images: 500,
    status: "Active"
  }
];
const [users, setUsers] = useState(() => {



  const saved =
    localStorage.getItem("users");

  return saved
    ? JSON.parse(saved)
    : defaultUsers;

});
const [datasets, setDatasets] = useState(() => {

  const saved =
    localStorage.getItem("datasets");

  return saved
    ? JSON.parse(saved)
    : defaultDatasets;

});
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [globalLoading, setGlobalLoading] =
    useState(false);
    const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

  }, [users]);
useEffect(() => {

  localStorage.setItem(
    "datasets",
    JSON.stringify(datasets)
  );

}, [datasets]);
  useEffect(() => {

    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

  }, [notifications]);

  return (
    <AppContext.Provider
      value={{

        uploadedImage,
        setUploadedImage,

        predictionResult,
        setPredictionResult,

       

        users,
        setUsers,

        datasets,
setDatasets,

 notifications,
        setNotifications,
        
        currentUser,
        setCurrentUser,

        sidebarOpen,
        setSidebarOpen,

        globalLoading,
        setGlobalLoading

      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}