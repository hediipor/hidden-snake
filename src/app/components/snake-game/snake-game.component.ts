import { Component, ElementRef, HostListener, ViewChild, AfterViewInit, OnDestroy, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'app-snake-game',
    templateUrl: './snake-game.component.html',
    styleUrls: ['./snake-game.component.css']
})
export class SnakeGameComponent implements AfterViewInit, OnDestroy {
    @ViewChild('gameCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
    @Output() closeGame = new EventEmitter<void>();

    private ctx!: CanvasRenderingContext2D;
    private gameLoopId: number | null = null;

    // Game Config
    private readonly gridSize = 20;
    private readonly tileCount = 30; // 600px / 20px
    private readonly gameSpeed = 100;

    // Game State
    private snake: { x: number, y: number }[] = [];
    private food: { x: number, y: number } = { x: 15, y: 15 };
    private dx = 0;
    private dy = 0;
    score = 0;
    gameOver = false;
    gameStarted = false;

    ngAfterViewInit(): void {
        const canvas = this.canvasRef.nativeElement;
        this.ctx = canvas.getContext('2d')!;
        this.resetGame();
        this.draw();
    }

    ngOnDestroy(): void {
        this.stopGameLoop();
    }

    startGame() {
        if (this.gameStarted) return;
        this.gameStarted = true;
        this.gameOver = false;
        this.resetGame();
        this.dx = 1; // Start moving right
        this.dy = 0;
        this.gameLoop();
    }

    private resetGame() {
        this.snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
        this.score = 0;
        this.dx = 0;
        this.dy = 0;
        this.spawnFood();
    }

    private stopGameLoop() {
        if (this.gameLoopId) {
            clearTimeout(this.gameLoopId);
            this.gameLoopId = null;
        }
    }

    private gameLoop() {
        if (!this.gameStarted) return;

        this.gameLoopId = window.setTimeout(() => {
            if (this.gameOver) return;

            this.update();
            this.draw();
            this.gameLoop();
        }, this.gameSpeed);
    }

    private update() {
        const head = { x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy };

        // Collision with walls
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            this.handleGameOver();
            return;
        }

        // Collision with self
        for (let i = 0; i < this.snake.length; i++) {
            if (head.x === this.snake[i].x && head.y === this.snake[i].y) {
                this.handleGameOver();
                return;
            }
        }

        this.snake.unshift(head);

        // Eat food
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.spawnFood();
        } else {
            this.snake.pop();
        }
    }

    private handleGameOver() {
        this.gameOver = true;
        this.gameStarted = false;
    }

    private spawnFood() {
        this.food = {
            x: Math.floor(Math.random() * this.tileCount),
            y: Math.floor(Math.random() * this.tileCount)
        };
        // Make sure food doesn't spawn on snake
        for (let part of this.snake) {
            if (this.food.x === part.x && this.food.y === part.y) {
                this.spawnFood();
                return;
            }
        }
    }

    private draw() {
        // Clear canvas
        this.ctx.fillStyle = '#050505'; // Very dark bg
        this.ctx.fillRect(0, 0, this.canvasRef.nativeElement.width, this.canvasRef.nativeElement.height);

        // Draw Grid (Subtle)
        this.ctx.strokeStyle = '#1a1a1a';
        this.ctx.lineWidth = 0.5;
        for (let i = 0; i < this.tileCount; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.gridSize, 0);
            this.ctx.lineTo(i * this.gridSize, this.canvasRef.nativeElement.height);
            this.ctx.stroke();
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.gridSize);
            this.ctx.lineTo(this.canvasRef.nativeElement.width, i * this.gridSize);
            this.ctx.stroke();
        }

        // Draw Food
        this.ctx.fillStyle = '#ff00ff'; // Neon Magenta
        this.ctx.shadowBlur = 15;
        this.ctx.shadowColor = '#ff00ff';
        this.ctx.fillRect(this.food.x * this.gridSize, this.food.y * this.gridSize, this.gridSize - 2, this.gridSize - 2);
        this.ctx.shadowBlur = 0; // Reset shadow

        // Draw Snake
        this.ctx.fillStyle = '#00ff00'; // Neon Green
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = '#00ff00';
        for (let part of this.snake) {
            this.ctx.fillRect(part.x * this.gridSize, part.y * this.gridSize, this.gridSize - 2, this.gridSize - 2);
        }
        this.ctx.shadowBlur = 0;
    }

    @HostListener('window:keydown', ['$event'])
    handleKeyboardEvent(event: KeyboardEvent) {
        if (!this.gameStarted && !this.gameOver && event.key === 'Enter') {
            this.startGame();
            return;
        }

        if (this.gameOver && event.key === 'Enter') {
            this.startGame();
            return;
        }

        if (event.key === 'Escape') {
            this.closeGame.emit();
            return;
        }

        switch (event.key) {
            case 'ArrowUp':
                if (this.dy === 0) { this.dx = 0; this.dy = -1; }
                break;
            case 'ArrowDown':
                if (this.dy === 0) { this.dx = 0; this.dy = 1; }
                break;
            case 'ArrowLeft':
                if (this.dx === 0) { this.dx = -1; this.dy = 0; }
                break;
            case 'ArrowRight':
                if (this.dx === 0) { this.dx = 1; this.dy = 0; }
                break;
        }
    }
}
