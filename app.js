// Get DOM elements
const fileInput = document.getElementById('fileInput');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const resultContainer = document.getElementById('result-container');
const statusDiv = document.getElementById('status');
const faceCountDiv = document.getElementById('faceCount');
const fileNameSpan = document.getElementById('fileName');

// Handle file input change
fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    
    if (file) {
        // Display file name
        fileNameSpan.textContent = file.name;
        
        // Show result container
        resultContainer.classList.add('show');
        
        // Update status
        statusDiv.textContent = 'Processando imagem...';
        statusDiv.className = 'status processing';
        faceCountDiv.textContent = '';
        
        // Read and process the image
        const reader = new FileReader();
        
        reader.onload = function(event) {
            const img = new Image();
            
            img.onload = function() {
                // Set canvas size to match image
                canvas.width = img.width;
                canvas.height = img.height;
                
                // Draw image on canvas
                ctx.drawImage(img, 0, 0);
                
                // Detect faces
                detectFaces(img);
            };
            
            img.src = event.target.result;
        };
        
        reader.readAsDataURL(file);
    }
});

// Face detection function
function detectFaces(img) {
    // Create a temporary canvas for tracking.js
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = img.width;
    tempCanvas.height = img.height;
    tempCtx.drawImage(img, 0, 0);
    
    // Initialize face tracker
    const tracker = new tracking.ObjectTracker('face');
    tracker.setInitialScale(4);
    tracker.setStepSize(2);
    tracker.setEdgesDensity(0.1);
    
    let faces = [];
    
    // Track faces
    tracker.on('track', function(event) {
        // Clear previous drawings
        ctx.drawImage(img, 0, 0);
        
        faces = event.data;
        
        if (faces.length === 0) {
            statusDiv.textContent = 'Nenhum rosto detectado';
            statusDiv.className = 'status processing';
            faceCountDiv.textContent = 'Tente com outra imagem';
        } else {
            statusDiv.textContent = 'Detecção concluída!';
            statusDiv.className = 'status success';
            
            const faceWord = faces.length === 1 ? 'rosto' : 'rostos';
            faceCountDiv.textContent = `${faces.length} ${faceWord} detectado(s)`;
            
            // Draw rectangles around detected faces
            faces.forEach(function(face) {
                ctx.strokeStyle = '#00b894';
                ctx.lineWidth = 3;
                ctx.strokeRect(face.x, face.y, face.width, face.height);
                
                // Add a semi-transparent overlay
                ctx.fillStyle = 'rgba(0, 184, 148, 0.2)';
                ctx.fillRect(face.x, face.y, face.width, face.height);
                
                // Add face number label
                ctx.fillStyle = '#00b894';
                ctx.font = 'bold 16px Arial';
                ctx.fillText(`Face ${faces.indexOf(face) + 1}`, face.x + 5, face.y + 20);
            });
        }
    });
    
    // Start tracking
    tracking.track(tempCanvas, tracker);
}

// Add drag and drop functionality
const container = document.querySelector('.container');

container.addEventListener('dragover', function(e) {
    e.preventDefault();
    e.stopPropagation();
    container.style.background = 'rgba(102, 126, 234, 0.1)';
});

container.addEventListener('dragleave', function(e) {
    e.preventDefault();
    e.stopPropagation();
    container.style.background = 'white';
});

container.addEventListener('drop', function(e) {
    e.preventDefault();
    e.stopPropagation();
    container.style.background = 'white';
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
        fileInput.files = files;
        fileInput.dispatchEvent(new Event('change'));
    }
});
