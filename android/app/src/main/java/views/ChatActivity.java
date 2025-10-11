package views;

import android.os.Bundle;
import android.view.View;
import android.widget.Button;

import androidx.appcompat.app.AppCompatActivity;

import io.ionic.starter.R;
import io.ionic.starter.databinding.ActivityChatBinding;

public class ChatActivity extends AppCompatActivity {

    private ActivityChatBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        binding = ActivityChatBinding.inflate(getLayoutInflater());
        setContentView(binding.getRoot());

        Button btnCerrar = (Button) findViewById(R.id.myButton);
        btnCerrar.setOnClickListener(new View.OnClickListener() {
          @Override
          public void onClick(View v) {
            setResult(RESULT_OK);
            finish();
          }
        });
    }
}
