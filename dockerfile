# Use the official Apache image
FROM httpd:2.4

# Copy your web content into the container
COPY ./index.html /usr/local/apache2/htdocs/
