const SecurityHeaders = () => {
  return (
    <>
      <meta name="referrer" content="no-referrer" />
      <meta
        httpEquiv="Content-Security-Policy"
        content="style-src 'self' 'unsafe-inline';"
      />
    </>
  );
};

export default SecurityHeaders;
