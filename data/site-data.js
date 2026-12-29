window.LITE_CONTENT_READY = fetch("/data/site-content.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Content request failed: ${response.status}`);
    return response.json();
  });
