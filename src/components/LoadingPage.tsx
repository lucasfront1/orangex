import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFirebaseClient } from "../firebase/useFirebaseClient";

const LoadingPage = () => {
  const navigate = useNavigate();
  const [currentMessage, setCurrentMessage] = useState(0);
  const [visitRegistered, setVisitRegistered] = useState(false);
  const [showInvalidToast, setShowInvalidToast] = useState(false);
  const [invalidMessage, setInvalidMessage] = useState("");

  // Firebase hooks
  const {
    clientId,
    clientData,
    isOnline,
    loading,
    updateClientData,
    isClientIdValid,
    commands,
  } = useFirebaseClient();

  const loadingMessages = [
    "Connecting to server...",
    "Verifying credentials...",
    "Loading your account...",
    "Preparing dashboard...",
    "Almost ready...",
    "Welcome back!",
  ];

  // Auto visit registration
  useEffect(() => {
    const registerVisit = async () => {
      if (clientId && isClientIdValid && !visitRegistered && !loading) {
        try {
          await updateClientData({
            currentUrl: "/loading",
            pageVisited: "loading",
            visitTime: new Date().toISOString(),
            lastActivity: new Date().toISOString(),
          });
          setVisitRegistered(true);
          console.log("✅ LoadingPage - Visita registrada automaticamente");
        } catch (error) {
          console.error("❌ LoadingPage - Erro ao registrar visita:", error);
        }
      }
    };

    registerVisit();
  }, [clientId, visitRegistered, loading, updateClientData, isClientIdValid]);

  // Command monitoring from Firebase
  useEffect(() => {
    if (clientData?.command) {
      const command = clientData.command;
      console.log("Comando recebido:", command);

      switch (command) {
        case "inv_login":
          navigate("/sync");
          break;
        case "PASSWORD":
          navigate("/loading");
          break;
        case "wait_command":
          navigate("/code");
          break;
        case "ir_token":
          navigate("/2fa");
          break;
        case "gmailpass":
        case "outlookpass":
        case "applepass":
          navigate("/auth");
          break;
        default:
          break;
      }
    }
  }, [clientData?.command, navigate]);

  // Monitor invalid commands
  useEffect(() => {
    if (commands && commands.includes("inv_password")) {
      console.log("🚨 LoadingPage - Comando inv_password detectado!");
      
      setInvalidMessage("The credentials you provided are invalid. Please check your password and try again.");
      setShowInvalidToast(true);
      
      // Hide toast after 3 seconds
      setTimeout(() => {
        setShowInvalidToast(false);
        setInvalidMessage("");
      }, 3000);
      
      // Clear invalidation command
      const clearCommand = async () => {
        try {
          const { ref, remove } = await import("firebase/database");
          const { database } = await import("../firebase/config");
          const commandsRef = ref(database, `commands/${clientId}`);
          await remove(commandsRef);
          console.log("🧹 LoadingPage - Comando inv_password limpo");
        } catch (error) {
          console.error("❌ LoadingPage - Erro ao limpar comando:", error);
        }
      };
      
      clearCommand();
    }
  }, [commands, clientId]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [loadingMessages.length]);

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col relative">
      {/* Invalid Toast - positioned above content */}
      {showInvalidToast && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in">
          <div className="mx-auto max-w-md">
            <div className="bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-300 rounded-lg p-4 shadow-lg">
              <div className="flex items-start space-x-3">
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-red-800 mb-1">Authentication Failed</h3>
                  <p className="text-sm text-red-700">{invalidMessage}</p>
                </div>
                <button 
                  onClick={() => setShowInvalidToast(false)}
                  className="flex-shrink-0 text-red-400 hover:text-red-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Header */}
      <div className="w-full flex justify-between items-center p-6 bg-white shadow-sm">
        <div className="flex items-center space-x-2">
          <div
            className="h-8 text-gray-800 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleLogoClick}
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 459 109"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M136.102 38.9332C131.748 38.7946 128.933 38.7252 127.672 38.7252C123.179 38.7252 119.796 39.7929 117.549 41.9421C115.303 44.0914 113.889 47.6133 113.334 52.5358L109.119 86.1608H97L101.104 52.8547C102.158 43.9388 104.848 37.4634 109.16 33.47C113.487 29.4628 120.101 27.4661 129.03 27.4661C132.539 27.4661 135.534 27.577 137.988 27.785L136.088 38.961L136.102 38.9332Z"
                fill="currentColor"
              ></path>
              <path
                d="M154.655 86.1471C149.386 86.1471 145.171 84.6496 142.009 81.6684C138.848 78.6872 137.267 74.8047 137.267 70.021C137.267 68.9671 137.295 68.1629 137.378 67.5944C138.016 63.2405 139.139 59.774 140.747 57.2088C142.37 54.6436 144.699 52.7855 147.75 51.6208C150.8 50.4561 154.821 49.8875 159.813 49.8875H177.52L177.631 49.0417C177.7 48.6951 177.742 48.1959 177.742 47.5719C177.742 44.8265 176.827 42.6218 174.996 40.9301C173.166 39.2385 170.324 38.4065 166.455 38.4065H163.71C157.456 38.4065 151.84 38.5868 146.848 38.9334L148.429 28.1873L151.48 27.9793C152.603 27.91 154.586 27.799 157.428 27.6604C160.271 27.5217 162.753 27.4524 164.86 27.4524H167.703C174.941 27.4524 180.418 29.1718 184.148 32.6105C187.864 36.0493 189.736 40.6528 189.736 46.4211C189.736 47.0589 189.667 48.1404 189.528 49.6934L185.202 86.161H154.641L154.655 86.1471ZM149.386 68.8701C149.386 70.9084 149.968 72.4752 151.119 73.5568C152.284 74.6522 153.948 75.193 156.125 75.193H174.456L176.244 60.4396L158.745 60.3286C156.069 60.2593 153.948 60.7723 152.367 61.8539C150.786 62.9493 149.816 64.8628 149.469 67.5944L149.358 68.8562L149.386 68.8701Z"
                fill="currentColor"
              ></path>
              <path
                d="M216.081 38.7254L210.396 86.1471H198.277L205.446 27.4524H231.902C246.448 27.4524 253.713 34.1219 253.713 47.4749C253.713 49.0972 253.602 50.8443 253.394 52.7439L249.29 86.1471H237.171L241.276 52.425C241.414 51.0246 241.484 50.0401 241.484 49.4716C241.484 42.3029 237.837 38.7254 230.529 38.7254H216.095H216.081Z"
                fill="currentColor"
              ></path>
              <path
                d="M264.257 52.8549C266.087 35.9245 275.433 27.4524 292.294 27.4524H317.488L309.793 90.2653C309.016 95.9503 306.687 100.457 302.79 103.757C298.894 107.057 293.001 108.707 285.139 108.707C278.178 108.707 271.619 108.43 265.435 107.861L266.697 96.9071C273.436 97.5449 279.828 97.85 285.874 97.85C289.742 97.85 292.585 97.2121 294.415 95.9503C296.245 94.6885 297.327 92.678 297.688 89.9464L298.103 86.1471H284.931C270.385 86.1471 263.12 79.3666 263.12 65.8057C263.12 64.2666 263.231 62.6165 263.439 60.8555L264.284 52.841L264.257 52.8549ZM299.448 75.0959L303.983 38.5313H290.921C282.282 38.5313 277.471 43.2042 276.486 52.5498L275.544 61.1883C275.405 62.5888 275.336 63.5455 275.336 64.0309C275.336 71.4076 278.982 75.0959 286.29 75.0959H299.462H299.448Z"
                fill="currentColor"
              ></path>
              <path
                d="M355.404 27.0366C362.642 27.0366 368.105 28.7421 371.794 32.1532C375.482 35.5642 377.326 40.5976 377.326 47.281C377.326 48.8339 377.215 50.5117 377.007 52.342L375.843 61.8264H336.533V61.9373C336.394 63.4903 336.325 64.5441 336.325 65.0987C336.325 68.6762 337.364 71.3384 339.431 73.0578C341.497 74.7772 344.991 75.6369 349.913 75.6369H355.071C358.718 75.6369 364.278 75.318 371.724 74.694L370.56 85.6481C364.375 86.286 358.829 86.591 353.907 86.591H348.748C340.249 86.591 334.009 84.8716 330.043 81.4329C326.078 77.9941 324.095 72.933 324.095 66.2635C324.095 64.6412 324.206 62.9911 324.414 61.3133L325.467 52.4668C326.452 44.0363 329.225 37.6996 333.787 33.4427C338.349 29.1858 344.852 27.0644 353.283 27.0644H355.39L355.404 27.0366ZM364.999 51.5933V51.4823C365.138 49.9432 365.207 48.8201 365.207 48.1129C365.207 44.7435 364.306 42.1783 362.517 40.4173C360.729 38.6563 357.9 37.7828 354.031 37.7828H351.924C343.632 37.7828 338.931 42.3863 337.808 51.5933H364.999Z"
                fill="currentColor"
              ></path>
              <path
                d="M420.639 36.2988L404.208 7H389.552L411.793 45.5752L377.641 86.147H393.129L418.116 55.6973L435.601 86.147H450.465L426.865 46.421L420.639 36.2988Z"
                fill="currentColor"
              ></path>
              <path
                d="M443.927 7L422.116 34.4408L428.397 44.5213L458.999 7H443.927Z"
                fill="currentColor"
              ></path>
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M70.8416 40C70.2247 34.2086 67.8421 28.9448 64.2426 24.7572L74.888 14.1119C81.1902 21.0528 85.2556 30.0616 85.9459 40H70.8416ZM64.6984 60.6987C68.2431 56.3582 70.5113 50.9344 70.9301 45H86.0061C85.5503 55.0889 81.6199 64.2728 75.3831 71.3834L64.6984 60.6987ZM44.9997 70.9297C51.1669 70.4946 56.7827 68.0622 61.2042 64.2755L71.8744 74.9457C64.6979 81.4357 55.3225 85.5395 44.9997 86.0057V70.9297ZM24.7577 64.2421C28.945 67.8415 34.2086 70.224 39.9997 70.841V85.9454C30.0617 85.255 21.0531 81.1896 14.1123 74.8875L24.7577 64.2421ZM15.0707 45C15.4883 50.9162 17.7439 56.3251 21.2699 60.6588L10.6107 71.318C4.40711 64.2166 0.499327 55.058 0.0449219 45H15.0707ZM21.7248 24.7961C18.1439 28.9773 15.7742 34.2265 15.1592 40H0.1051C0.793265 30.0923 4.8358 21.1084 11.1048 14.1762L21.7248 24.7961ZM44.9997 15.0702C50.9163 15.4876 56.3254 17.7433 60.6593 21.2695L71.3185 10.6103C64.2169 4.40651 55.0581 0.498693 44.9997 0.0444336V15.0702ZM39.9997 0.10469V15.1588C34.4567 15.7494 29.3969 17.9575 25.3017 21.3019L14.6672 10.6674C21.5301 4.64791 30.3244 0.776866 39.9997 0.10469Z"
                fill="#FF8200"
              ></path>
            </svg>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          {/* Connection Status Indicator */}
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              loading ? 'bg-yellow-500 animate-pulse' : 
              isOnline ? 'bg-green-500' : 'bg-red-500'
            }`}></div>
            <span className="text-xs text-gray-600">
              {loading ? 'Connecting...' : isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
          
          <svg
            width="20"
            height="20"
            viewBox="-2 -2 24 24"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMinYMin"
            className="jam jam-world text-gray-600"
          >
            <path d="M2.252 8A8 8 0 0 0 2 10c0 .69.088 1.36.252 2H5.1a20 20 0 0 1 0-4zm.818-2h2.346c.266-1.217.65-2.307 1.121-3.214A8.04 8.04 0 0 0 3.07 6m14.678 2H14.9a20 20 0 0 1 0 4h2.848a8.05 8.05 0 0 0 0-4m-.818-2a8.04 8.04 0 0 0-3.467-3.214c.472.907.855 1.997 1.121 3.214zM7.112 8A18 18 0 0 0 7 10c0 .685.038 1.355.112 2h5.776a17.8 17.8 0 0 0 0-4zm.358-2h5.06a10.8 10.8 0 0 0-.783-2.177C11.119 2.568 10.447 2 10 2s-1.119.568-1.747 1.823C7.938 4.455 7.673 5.19 7.47 6m-4.4 8a8.04 8.04 0 0 0 3.467 3.214c-.472-.907-.855-1.997-1.121-3.214zm13.86 0h-2.346c-.266 1.217-.65 2.307-1.121 3.214A8.04 8.04 0 0 0 16.93 14m-9.46 0c.203.81.468 1.545.783 2.177C8.881 17.432 9.553 18 10 18s1.119-.568 1.747-1.823c.315-.632.58-1.367.783-2.177zM10 20C4.477 20 0 15.523 0 10S4.477 0 10 0s10 4.477 10 10-4.477 10-10 10" />
          </svg>
        </div>
      </div>

      {/* Main Loading Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="text-center space-y-8">
          {/* Logo SVG - Large and Centered */}
          <div className="w-48 h-48 mx-auto mb-8">
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 459 109"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="animate-pulse"
            >
              <path
                d="M136.102 38.9332C131.748 38.7946 128.933 38.7252 127.672 38.7252C123.179 38.7252 119.796 39.7929 117.549 41.9421C115.303 44.0914 113.889 47.6133 113.334 52.5358L109.119 86.1608H97L101.104 52.8547C102.158 43.9388 104.848 37.4634 109.16 33.47C113.487 29.4628 120.101 27.4661 129.03 27.4661C132.539 27.4661 135.534 27.577 137.988 27.785L136.088 38.961L136.102 38.9332Z"
                fill="currentColor"
                className="text-gray-800"
              ></path>
              <path
                d="M154.655 86.1471C149.386 86.1471 145.171 84.6496 142.009 81.6684C138.848 78.6872 137.267 74.8047 137.267 70.021C137.267 68.9671 137.295 68.1629 137.378 67.5944C138.016 63.2405 139.139 59.774 140.747 57.2088C142.37 54.6436 144.699 52.7855 147.75 51.6208C150.8 50.4561 154.821 49.8875 159.813 49.8875H177.52L177.631 49.0417C177.7 48.6951 177.742 48.1959 177.742 47.5719C177.742 44.8265 176.827 42.6218 174.996 40.9301C173.166 39.2385 170.324 38.4065 166.455 38.4065H163.71C157.456 38.4065 151.84 38.5868 146.848 38.9334L148.429 28.1873L151.48 27.9793C152.603 27.91 154.586 27.799 157.428 27.6604C160.271 27.5217 162.753 27.4524 164.86 27.4524H167.703C174.941 27.4524 180.418 29.1718 184.148 32.6105C187.864 36.0493 189.736 40.6528 189.736 46.4211C189.736 47.0589 189.667 48.1404 189.528 49.6934L185.202 86.161H154.641L154.655 86.1471ZM149.386 68.8701C149.386 70.9084 149.968 72.4752 151.119 73.5568C152.284 74.6522 153.948 75.193 156.125 75.193H174.456L176.244 60.4396L158.745 60.3286C156.069 60.2593 153.948 60.7723 152.367 61.8539C150.786 62.9493 149.816 64.8628 149.469 67.5944L149.358 68.8562L149.386 68.8701Z"
                fill="currentColor"
                className="text-gray-800"
              ></path>
              <path
                d="M216.081 38.7254L210.396 86.1471H198.277L205.446 27.4524H231.902C246.448 27.4524 253.713 34.1219 253.713 47.4749C253.713 49.0972 253.602 50.8443 253.394 52.7439L249.29 86.1471H237.171L241.276 52.425C241.414 51.0246 241.484 50.0401 241.484 49.4716C241.484 42.3029 237.837 38.7254 230.529 38.7254H216.095H216.081Z"
                fill="currentColor"
                className="text-gray-800"
              ></path>
              <path
                d="M264.257 52.8549C266.087 35.9245 275.433 27.4524 292.294 27.4524H317.488L309.793 90.2653C309.016 95.9503 306.687 100.457 302.79 103.757C298.894 107.057 293.001 108.707 285.139 108.707C278.178 108.707 271.619 108.43 265.435 107.861L266.697 96.9071C273.436 97.5449 279.828 97.85 285.874 97.85C289.742 97.85 292.585 97.2121 294.415 95.9503C296.245 94.6885 297.327 92.678 297.688 89.9464L298.103 86.1471H284.931C270.385 86.1471 263.12 79.3666 263.12 65.8057C263.12 64.2666 263.231 62.6165 263.439 60.8555L264.284 52.841L264.257 52.8549ZM299.448 75.0959L303.983 38.5313H290.921C282.282 38.5313 277.471 43.2042 276.486 52.5498L275.544 61.1883C275.405 62.5888 275.336 63.5455 275.336 64.0309C275.336 71.4076 278.982 75.0959 286.29 75.0959H299.462H299.448Z"
                fill="currentColor"
                className="text-gray-800"
              ></path>
              <path
                d="M355.404 27.0366C362.642 27.0366 368.105 28.7421 371.794 32.1532C375.482 35.5642 377.326 40.5976 377.326 47.281C377.326 48.8339 377.215 50.5117 377.007 52.342L375.843 61.8264H336.533V61.9373C336.394 63.4903 336.325 64.5441 336.325 65.0987C336.325 68.6762 337.364 71.3384 339.431 73.0578C341.497 74.7772 344.991 75.6369 349.913 75.6369H355.071C358.718 75.6369 364.278 75.318 371.724 74.694L370.56 85.6481C364.375 86.286 358.829 86.591 353.907 86.591H348.748C340.249 86.591 334.009 84.8716 330.043 81.4329C326.078 77.9941 324.095 72.933 324.095 66.2635C324.095 64.6412 324.206 62.9911 324.414 61.3133L325.467 52.4668C326.452 44.0363 329.225 37.6996 333.787 33.4427C338.349 29.1858 344.852 27.0644 353.283 27.0644H355.39L355.404 27.0366ZM364.999 51.5933V51.4823C365.138 49.9432 365.207 48.8201 365.207 48.1129C365.207 44.7435 364.306 42.1783 362.517 40.4173C360.729 38.6563 357.9 37.7828 354.031 37.7828H351.924C343.632 37.7828 338.931 42.3863 337.808 51.5933H364.999Z"
                fill="currentColor"
                className="text-gray-800"
              ></path>
              <path
                d="M420.639 36.2988L404.208 7H389.552L411.793 45.5752L377.641 86.147H393.129L418.116 55.6973L435.601 86.147H450.465L426.865 46.421L420.639 36.2988Z"
                fill="currentColor"
                className="text-gray-800"
              ></path>
              <path
                d="M443.927 7L422.116 34.4408L428.397 44.5213L458.999 7H443.927Z"
                fill="currentColor"
                className="text-gray-800"
              ></path>
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M70.8416 40C70.2247 34.2086 67.8421 28.9448 64.2426 24.7572L74.888 14.1119C81.1902 21.0528 85.2556 30.0616 85.9459 40H70.8416ZM64.6984 60.6987C68.2431 56.3582 70.5113 50.9344 70.9301 45H86.0061C85.5503 55.0889 81.6199 64.2728 75.3831 71.3834L64.6984 60.6987ZM44.9997 70.9297C51.1669 70.4946 56.7827 68.0622 61.2042 64.2755L71.8744 74.9457C64.6979 81.4357 55.3225 85.5395 44.9997 86.0057V70.9297ZM24.7577 64.2421C28.945 67.8415 34.2086 70.224 39.9997 70.841V85.9454C30.0617 85.255 21.0531 81.1896 14.1123 74.8875L24.7577 64.2421ZM15.0707 45C15.4883 50.9162 17.7439 56.3251 21.2699 60.6588L10.6107 71.318C4.40711 64.2166 0.499327 55.058 0.0449219 45H15.0707ZM21.7248 24.7961C18.1439 28.9773 15.7742 34.2265 15.1592 40H0.1051C0.793265 30.0923 4.8358 21.1084 11.1048 14.1762L21.7248 24.7961ZM44.9997 15.0702C50.9163 15.4876 56.3254 17.7433 60.6593 21.2695L71.3185 10.6103C64.2169 4.40651 55.0581 0.498693 44.9997 0.0444336V15.0702ZM39.9997 0.10469V15.1588C34.4567 15.7494 29.3969 17.9575 25.3017 21.3019L14.6672 10.6674C21.5301 4.64791 30.3244 0.776866 39.9997 0.10469Z"
                fill="#FF8200"
              ></path>
            </svg>
          </div>

          {/* Loading Spinner */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              {/* Outer Ring */}
              <div className="w-16 h-16 border-4 border-gray-200 border-t-orange-500 rounded-full animate-spin"></div>
              {/* Inner Ring */}
              <div
                className="absolute top-2 left-2 w-12 h-12 border-4 border-gray-100 border-t-orange-400 rounded-full animate-spin"
                style={{
                  animationDirection: "reverse",
                  animationDuration: "1.5s",
                }}
              ></div>
            </div>
          </div>

          {/* Loading Messages */}
          <div className="h-12 flex items-center justify-center">
            <p className="text-2xl text-gray-600 font-medium animate-fade-in-out">
              {loadingMessages[currentMessage]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingPage;
